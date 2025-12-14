document.addEventListener("DOMContentLoaded", () => {

  const fetchBtn = document.getElementById("fetchBtn");
  const xhrBtn = document.getElementById("xhrBtn");

  const postForm = document.getElementById("postForm");

  const result = document.getElementById("result");
  const message = document.getElementById("message");

  const idEl = document.getElementById("postId");
  const titleEl = document.getElementById("title");
  const bodyEl = document.getElementById("body");


  // Task 1: API Interaction Using GET Requests

  fetchBtn.addEventListener("click", async () => {
    result.textContent = "Loading post 1 (fetch)...";

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

      if (!response.ok) {
        throw new Error("Request failed. Status: " + response.status);
      }

      const data = await response.json();
      result.innerHTML = `
        <h3>${data.title}</h3>
        <p>${data.body}</p>
      `;

    } catch (error) {
      result.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
  });


  // Task 2: API Interaction Using XMLHttpRequest

  xhrBtn.addEventListener("click", () => {
    result.textContent = "Loading post 2 (XHR)...";

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/2");

    xhr.onload = () => {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        result.innerHTML = `
          <h3>${data.title}</h3>
          <p>${data.body}</p>
        `;
      } else {
        result.innerHTML = `<p class="error">XHR Error: Status ${xhr.status}</p>`;
      }
    };

    xhr.onerror = () => {
      result.innerHTML = `<p class="error">Network Error (XHR)</p>`;
    };

    xhr.send();
  });


  // Task 3: Send Data Using POST

  // Task 4: Update Data Using PUT
  postForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const clickedBtn = e.submitter;
    const clickedBtnId = clickedBtn.id;

    if (clickedBtnId === "putBtn") {
      idEl.required     = true;
      titleEl.required  = true;
      bodyEl.required   = true;

    } else {
      idEl.required     = false;
      titleEl.required  = true;
      bodyEl.required   = true;
    }

    if (!postForm.checkValidity()) {
      postForm.reportValidity();
      return;
    }

    const id = idEl.value.trim();
    const title = titleEl.value.trim();
    const body = bodyEl.value.trim();

    if (clickedBtnId === "postBtn") {
      message.textContent = "Sending POST...";

      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=UTF-8" },
          body: JSON.stringify({
            title: title,
            body: body,
            userId: 1
          })
        });

        if (!response.ok) {
          throw new Error("POST failed. Status: " + response.status);
        }

        const data = await response.json();

        message.innerHTML = `
          <p class="success">POST Success ✅ New ID: ${data.id}</p>
          <pre>${JSON.stringify(data, null, 2)}</pre>
        `;

      } catch (error) {
        message.innerHTML = `<p class="error">Error: ${error.message}</p>`;
      }

      return;
    }

    message.textContent = "Sending PUT...";

    const xhr = new XMLHttpRequest();
    xhr.open("PUT", `https://jsonplaceholder.typicode.com/posts/${id}`);
    xhr.setRequestHeader("Content-Type", "application/json; charset=UTF-8");

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);

        message.innerHTML = `
          <p class="success">PUT Success ✅ Updated ID: ${data.id}</p>
          <pre>${JSON.stringify(data, null, 2)}</pre>
        `;
      } else {
        message.innerHTML = `<p class="error">PUT failed. Status: ${xhr.status}</p>`;
      }
    };

    xhr.onerror = () => {
      message.innerHTML = `<p class="error">Network Error (PUT)</p>`;
    };

    xhr.send(JSON.stringify({
      id: Number(id),
      title: title,
      body: body,
      userId: 1
    }));

  });



});
