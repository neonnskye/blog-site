document.addEventListener("DOMContentLoaded", function () {
  loadPosts();

  const authForm = document.getElementById("auth-form");
  const emailInput = authForm?.querySelector('input[name="email"]');
  const signupFormBtn = document.getElementById("btn-signup");
  const loginFormBtn = document.getElementById("btn-login");

  const navSignup = document.getElementById("nav-signup");
  if (navSignup && authForm) {
    navSignup.addEventListener("click", function () {
      authForm.style.display = "flex";
      if (emailInput) emailInput.style.display = "";
      if (signupFormBtn) signupFormBtn.style.display = "";
      if (loginFormBtn) loginFormBtn.style.display = "none";
    });
  }

  const navLogin = document.getElementById("nav-login");
  if (navLogin && authForm) {
    navLogin.addEventListener("click", function () {
      authForm.style.display = "flex";
      if (emailInput) emailInput.style.display = "none";
      if (signupFormBtn) signupFormBtn.style.display = "none";
      if (loginFormBtn) loginFormBtn.style.display = "";
    });
  }

  if (authForm) {
    authForm.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (loginFormBtn && loginFormBtn.style.display !== "none") {
        loginFormBtn.click();
      } else if (signupFormBtn && signupFormBtn.style.display !== "none") {
        signupFormBtn.click();
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (!authForm || authForm.style.display === "none") return;
    if (authForm.contains(e.target)) return;
    if (e.target === navSignup || e.target === navLogin) return;
    const inputs = authForm.querySelectorAll("input");
    let hasValue = false;
    inputs.forEach(function (input) {
      if (input.value.trim() !== "") hasValue = true;
    });
    if (hasValue) return;
    authForm.style.display = "none";
  });

  const signupBtn = document.getElementById("btn-signup");

  if (signupBtn) {
    signupBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const form = signupBtn.closest("form");
      const email = form.querySelector('input[name="email"]').value.trim();
      const username = form
        .querySelector('input[name="username"]')
        .value.trim();
      const password = form.querySelector('input[name="password"]').value;

      if (!email || !username || !password) {
        alert("please fill in all fields.");
        return;
      }

      fetch("signup.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email, username, password }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (!data.success) {
            alert(data.message);
            return;
          }
          form.reset();
          location.reload();
        })
        .catch(() => alert("something went wrong. please try again."));
    });
  }

  const loginBtn = document.getElementById("btn-login");

  if (loginBtn) {
    loginBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const form = loginBtn.closest("form");
      const username = form
        .querySelector('input[name="username"]')
        .value.trim();
      const password = form.querySelector('input[name="password"]').value;

      if (!username || !password) {
        alert("please enter username and password.");
        return;
      }

      fetch("login.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username, password }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (!data.success) {
            alert(data.message);
            return;
          }
          form.reset();
          location.reload();
        })
        .catch(() => alert("something went wrong. please try again."));
    });
  }

  const blogForm = document.getElementById("blog-form");
  const blogFormHeading = document.getElementById("blog-form-heading");
  const overlay = document.getElementById("overlay");
  const navCreate = document.getElementById("nav-create");
  if (navCreate) {
    navCreate.addEventListener("click", function () {
      const isLoggedIn = !!document.getElementById("nav-logout");
      if (!isLoggedIn) {
        alert("please log in or sign up to create posts.");
        return;
      }
      blogFormMode = "create";
      editingPostId = null;
      if (blogForm) blogForm.reset();
      if (blogFormHeading) blogFormHeading.textContent = "create a post";
      if (postBtn) postBtn.textContent = "submit post";
      if (blogForm) blogForm.style.display = "flex";
      if (overlay) overlay.style.display = "block";
    });
  }

  document.addEventListener("click", function (e) {
    if (
      !blogForm ||
      blogForm.style.display === "none" ||
      blogForm.style.display === ""
    )
      return;
    if (blogForm.contains(e.target)) return;
    if (e.target === navCreate) return;
    const inputs = blogForm.querySelectorAll("input, textarea");
    let hasValue = false;
    inputs.forEach(function (input) {
      if (input.value.trim() !== "") hasValue = true;
    });
    if (hasValue) return;
    blogForm.style.display = "none";
    if (overlay) overlay.style.display = "none";
  });

  const postBtn = document.getElementById("btn-post");
  if (postBtn) {
    postBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const form = postBtn.closest("form");
      const title = form.querySelector('input[name="title"]').value.trim();
      const imageUrl = form.querySelector('input[name="image"]').value.trim();
      const content = form.querySelector('textarea[name="content"]').value;

      const errors = [];
      if (!title) {
        errors.push("title is required.");
      } else if (title.length > 255) {
        errors.push("title must be no longer than 255 characters.");
      }
      if (!imageUrl) {
        errors.push("image url is required.");
      } else {
        try {
          new URL(imageUrl);
        } catch (_) {
          errors.push("image url is not valid.");
        }
      }
      if (content.trim() === "") {
        errors.push("content is required.");
      } else if (content.length > 2048) {
        errors.push("content must not exceed 2048 characters.");
      }

      if (errors.length) {
        alert(errors.join(" "));
        return;
      }

      const endpoint =
        blogFormMode === "update" ? "update_post.php" : "create_post.php";
      const params = new URLSearchParams({ title, image: imageUrl, content });
      if (blogFormMode === "update" && editingPostId != null) {
        params.append("post_id", editingPostId);
      }

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      })
        .then((r) => r.json())
        .then((data) => {
          if (!data.success) {
            alert(data.message);
            return;
          }
          form.reset();
          if (blogForm) blogForm.style.display = "none";
          if (overlay) overlay.style.display = "none";
          if (blogFormMode === "update") {
            const profile = document.getElementById("nav-profile");
            loadPosts(profile ? profile.dataset.userId : undefined);
          } else {
            loadPosts();
          }
        })
        .catch(() => alert("something went wrong. please try again."));
    });
  }

  const navHome = document.getElementById("nav-home");
  if (navHome) {
    navHome.addEventListener("click", function () {
      location.reload();
    });
  }

  const navProfile = document.getElementById("nav-profile");
  if (navProfile) {
    navProfile.addEventListener("click", function () {
      const userId = navProfile.dataset.userId;
      if (!userId) return;
      loadPosts(userId);
    });
  }

  const logoutBtn = document.getElementById("nav-logout");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", function () {
    fetch("logout.php", { method: "POST" })
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) {
          alert(data.message);
          return;
        }
        location.reload();
      })
      .catch(() => alert("something went wrong. please try again."));
  });
});

const PREVIEW_LENGTH_SINGLE = 300;
const PREVIEW_LENGTH_DOUBLE = 240;

function previewText(content, length) {
  return content.length > length
    ? content.slice(0, length).trim() + "\u2026"
    : content;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function createPostElement(post) {
  const article = document.createElement("article");
  article.className =
    "shrink-0 w-96 bg-lavender-veil overflow-hidden cursor-pointer";

  const img = document.createElement("img");
  img.src = post.image;
  img.alt = "post banner";
  img.className = "w-full aspect-4/3 object-cover";
  article.appendChild(img);

  const body = document.createElement("div");
  body.className = "p-6 flex flex-col gap-2 text-deep-lilac";

  const title = document.createElement("h2");
  title.className = "font-playfair text-2xl font-bold leading-snug";
  title.textContent = post.title;
  body.appendChild(title);

  const subtitle = document.createElement("p");
  subtitle.className = "font-playfair italic font-semibold text-base";
  subtitle.textContent =
    "@" + post.username + " | " + formatDate(post.updated_at);
  body.appendChild(subtitle);

  const preview = document.createElement("p");
  preview.className = "font-pt-sans text-sm leading-relaxed";
  preview.dataset.content = post.content;
  body.appendChild(preview);

  article.appendChild(body);

  article.addEventListener("click", function (e) {
    e.stopPropagation();
    openPostView(post);
  });

  return article;
}

const postView = document.getElementById("post-view");
const postViewImage = document.getElementById("post-view-image");
const postViewTitle = document.getElementById("post-view-title");
const postViewSubtitle = document.getElementById("post-view-subtitle");
const postViewContent = document.getElementById("post-view-content");
const postViewDeleteBtn = document.getElementById("post-view-delete");
const postViewUpdateBtn = document.getElementById("post-view-update");
let currentPost = null;
let blogFormMode = "create";
let editingPostId = null;
let postViewOffset = 0;
let postViewTargetOffset = 0;
let postViewMaxOffset = 0;
let postViewAnimId = 0;

function openPostView(post) {
  if (!postView) return;
  currentPost = post;
  const navProfile = document.getElementById("nav-profile");
  const currentUserId = navProfile ? navProfile.dataset.userId : null;
  const isAuthor =
    currentUserId !== null && String(post.author_id) === String(currentUserId);
  const actions = document.getElementById("post-view-actions");
  if (actions) actions.style.display = isAuthor ? "flex" : "none";
  if (postViewImage) postViewImage.src = post.image;
  if (postViewTitle) postViewTitle.textContent = post.title;
  if (postViewSubtitle) {
    postViewSubtitle.textContent =
      "@" + post.username + " | " + formatDate(post.updated_at);
  }
  if (postViewContent) postViewContent.textContent = post.content;
  cancelAnimationFrame(postViewAnimId);
  postViewOffset = 0;
  postViewTargetOffset = 0;
  postView.style.setProperty("--tw-translate-y", "0px");
  postView.style.display = "flex";
  document.body.style.overflow = "hidden";
  const overlay = document.getElementById("overlay");
  if (overlay) overlay.style.display = "block";
  requestAnimationFrame(computePostViewMaxOffset);
}

function computePostViewMaxOffset() {
  if (!postView || postView.style.display === "none") return;
  const rect = postView.getBoundingClientRect();
  postViewMaxOffset = Math.max(0, rect.height + 2 * rect.top - window.innerHeight);
}

function animatePostView() {
  if (!postView) return;
  const diff = postViewTargetOffset - postViewOffset;
  if (Math.abs(diff) < 0.5) {
    postViewOffset = postViewTargetOffset;
    postView.style.setProperty("--tw-translate-y", -postViewOffset + "px");
    postViewAnimId = 0;
    return;
  }
  postViewOffset += diff * 0.18;
  postView.style.setProperty("--tw-translate-y", -postViewOffset + "px");
  postViewAnimId = requestAnimationFrame(animatePostView);
}

postView?.addEventListener("wheel", function (e) {
  if (!postView || postView.style.display === "none") return;
  if (postViewMaxOffset <= 0) return;
  e.preventDefault();
  postViewTargetOffset += e.deltaY;
  postViewTargetOffset = Math.max(
    0,
    Math.min(postViewTargetOffset, postViewMaxOffset),
  );
  if (!postViewAnimId) postViewAnimId = requestAnimationFrame(animatePostView);
}, { passive: false });

window.addEventListener("resize", computePostViewMaxOffset);

function closePostView() {
  if (!postView) return;
  cancelAnimationFrame(postViewAnimId);
  postViewAnimId = 0;
  postView.style.display = "none";
  postView.style.setProperty("--tw-translate-y", "0px");
  postViewOffset = 0;
  postViewTargetOffset = 0;
  document.body.style.overflow = "";
  const overlay = document.getElementById("overlay");
  if (overlay) overlay.style.display = "none";
}

document.addEventListener("click", function (e) {
  if (
    !postView ||
    postView.style.display === "none" ||
    postView.style.display === ""
  )
    return;
  if (postView.contains(e.target)) return;
  if (e.target.closest("#posts article")) return;
  closePostView();
});

if (postViewDeleteBtn) {
  postViewDeleteBtn.addEventListener("click", function () {
    if (!currentPost) return;
    fetch("delete_post.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ post_id: currentPost.id }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) {
          alert(data.message);
          return;
        }
        closePostView();
        const navProfile = document.getElementById("nav-profile");
        loadPosts(navProfile ? navProfile.dataset.userId : undefined);
      })
      .catch(() => alert("something went wrong. please try again."));
  });
}

if (postViewUpdateBtn) {
  postViewUpdateBtn.addEventListener("click", function () {
    if (!currentPost) return;
    const form = document.getElementById("blog-form");
    if (!form) return;
    blogFormMode = "update";
    editingPostId = currentPost.id;
    closePostView();
    form.querySelector('input[name="title"]').value = currentPost.title;
    form.querySelector('input[name="image"]').value = currentPost.image;
    form.querySelector('textarea[name="content"]').value =
      currentPost.content;
    const heading = document.getElementById("blog-form-heading");
    if (heading) heading.textContent = "update a post";
    const btn = document.getElementById("btn-post");
    if (btn) btn.textContent = "update post";
    form.style.display = "flex";
    const overlay = document.getElementById("overlay");
    if (overlay) overlay.style.display = "block";
  });
}

const postsContainer = document.querySelector("#posts > div");
let postsOffset = 0;
let postsTargetOffset = 0;
let postsMaxOffset = 0;
let postsAnimId = 0;

function computePostsMaxOffset() {
  if (!postsContainer) return;
  postsMaxOffset = Math.max(
    0,
    postsContainer.scrollWidth - postsContainer.clientWidth,
  );
}

function animatePosts() {
  if (!postsContainer) return;
  const diff = postsTargetOffset - postsOffset;
  if (Math.abs(diff) < 0.5) {
    postsOffset = postsTargetOffset;
    postsContainer.style.translate = -postsOffset + "px 0";
    postsAnimId = 0;
    return;
  }
  postsOffset += diff * 0.18;
  postsContainer.style.translate = -postsOffset + "px 0";
  postsAnimId = requestAnimationFrame(animatePosts);
}

postsContainer?.addEventListener("wheel", function (e) {
  if (!postsContainer) return;
  if (postView && postView.style.display === "flex") return;
  if (postsMaxOffset <= 0) return;
  e.preventDefault();
  const delta =
    Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  postsTargetOffset += delta;
  postsTargetOffset = Math.max(
    0,
    Math.min(postsTargetOffset, postsMaxOffset),
  );
  if (!postsAnimId) postsAnimId = requestAnimationFrame(animatePosts);
}, { passive: false });

window.addEventListener("resize", computePostsMaxOffset);

function applyPreview(article) {
  const title = article.querySelector("h2");
  const preview = article.querySelector("p.font-pt-sans");
  if (!title || !preview) return;
  const content = preview.dataset.content ?? "";
  const singleLineHeight = parseFloat(getComputedStyle(title).lineHeight);
  const isSingleLine = title.clientHeight <= Math.ceil(singleLineHeight * 1.5);
  preview.textContent = previewText(
    content,
    isSingleLine ? PREVIEW_LENGTH_SINGLE : PREVIEW_LENGTH_DOUBLE,
  );
}

function loadPosts(authorId) {
  const container = document.querySelector("#posts > div");
  if (!container) return;

  const url =
    "posts.php" +
    (authorId ? "?author_id=" + encodeURIComponent(authorId) : "");

  fetch(url)
    .then((r) => r.json())
    .then((data) => {
      container.innerHTML = "";
      if (!data.success) {
        alert(data.message);
        return;
      }
      data.posts.forEach(function (post) {
        const article = createPostElement(post);
        container.appendChild(article);
        applyPreview(article);
      });
      cancelAnimationFrame(postsAnimId);
      postsAnimId = 0;
      postsOffset = 0;
      postsTargetOffset = 0;
      container.style.translate = "0 0";
      computePostsMaxOffset();
    })
    .catch(() => alert("something went wrong. please try again."));
}
