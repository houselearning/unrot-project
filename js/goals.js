const list = document.getElementById("goalList");
const form = document.getElementById("goalForm");

auth.onAuthStateChanged(user => {
  if (!user) return;

  form.onsubmit = e => {
    e.preventDefault();
    db.collection("users").doc(user.uid).collection("goals").add({
      text: goalInput.value,
      done: false
    });
    goalInput.value = "";
  };

  db.collection("users").doc(user.uid).collection("goals")
    .onSnapshot(snapshot => {
      list.innerHTML = "";
      snapshot.forEach(doc => {
        let li = document.createElement("li");
        li.textContent = doc.data().text;
        li.onclick = () => doc.ref.update({ done: !doc.data().done });
        if (doc.data().done) li.classList.add("done");
        list.appendChild(li);
      });
    });
});
