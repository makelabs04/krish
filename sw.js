self.addEventListener("push", event => {
  console.log("Push event received!", event);

  let data = { title: "Default title", message: "Default message" };

  try {
    data = event.data.json();
  } catch (err) {
    console.error("Push data is not JSON", err);
  }

  self.registration.showNotification(data.title, {
    body: data.message,
    icon: "/icon.png"
  });
});