async function loadBlogs() {
  const list = document.getElementById("blogList");

  try {
    const res = await fetch("blogs.json");
    const blogs = await res.json();

    blogs.forEach(blog => {
      const item = document.createElement("a");
      item.href = blog.file;
      item.className = "blog-item";

      item.innerHTML = `
        <h3>${blog.title}</h3>
        <p>${blog.description}</p>
      `;

      list.appendChild(item);
    });

  } catch (err) {
    console.error("Error loading blogs:", err);
    list.innerHTML = "<p>Failed to load blog list.</p>";
  }
}

loadBlogs();
