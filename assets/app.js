// 사이클 목록 화면: 검색, 판정 필터, 표 정렬. 다른 화면에서는 아무 일도 하지 않는다.
(function () {
  var table = document.getElementById("list");
  if (!table) return;
  var rows = Array.prototype.slice.call(table.tBodies[0].rows);
  var query = document.getElementById("q");
  var count = document.getElementById("count");
  var grade = "";

  function apply() {
    var words = (query.value || "").toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (row) {
      var text = row.getAttribute("data-text");
      var ok = (!grade || row.getAttribute("data-grade") === grade) &&
        words.every(function (w) { return text.indexOf(w) !== -1; });
      row.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown + "개";
  }

  query.addEventListener("input", apply);
  Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (button) {
    button.addEventListener("click", function () {
      grade = button.getAttribute("data-grade");
      Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (b) { b.classList.toggle("on", b === button); });
      apply();
    });
  });

  Array.prototype.forEach.call(table.tHead.rows[0].cells, function (th, index) {
    th.addEventListener("click", function () {
      var dir = th.getAttribute("data-dir") === "asc" ? "desc" : "asc";
      Array.prototype.forEach.call(table.tHead.rows[0].cells, function (other) { other.removeAttribute("data-dir"); });
      th.setAttribute("data-dir", dir);
      rows.sort(function (a, b) {
        var x = a.cells[index].textContent.trim(), y = b.cells[index].textContent.trim();
        var r = x.localeCompare(y, "ko", { numeric: true });
        return dir === "asc" ? r : -r;
      });
      rows.forEach(function (row) { table.tBodies[0].appendChild(row); });
    });
  });
})();
