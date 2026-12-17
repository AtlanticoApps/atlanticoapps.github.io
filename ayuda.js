function openTopic(hash) {
  const target = document.getElementById(hash.slice(1));
  const disclosure = target?.closest(".help-topic")?.querySelector(".help-topic > details");
  if (disclosure) disclosure.open = true;
}

document.querySelector(".help-index").addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link) openTopic(link.hash);
});

window.addEventListener("hashchange", () => openTopic(window.location.hash));
openTopic(window.location.hash);
