const list = document.querySelector("#sermon-list");
const query = document.querySelector("#query");
const clearButton = document.querySelector("#clear-search");
const count = document.querySelector("#result-count");
const datasetDate = document.querySelector("#dataset-date");
const searchStatus = document.querySelector("#search-status");

function formatDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "게시일 미확인";
  const [year, month, day] = value.split("-");
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}

function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) return "재생 시간 미확인";
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}분 ${String(remainder).padStart(2, "0")}초`;
}

function render(records, total) {
  list.replaceChildren();
  count.textContent = `${records.length} / ${total}건`;

  if (records.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = query.value.trim()
      ? "검색 결과가 없습니다. 다른 제목으로 검색해 보세요."
      : "아직 등록된 설교 메타데이터가 없습니다.";
    list.append(empty);
    searchStatus.textContent = query.value.trim() ? "검색 결과가 없습니다." : "등록된 설교가 없습니다.";
    return;
  }

  for (const record of records) {
    const article = document.createElement("article");
    article.className = "sermon-card";
    const heading = document.createElement("h3");
    heading.textContent = record.title;

    const meta = document.createElement("dl");
    meta.className = "meta";
    const dateTerm = document.createElement("dt");
    dateTerm.textContent = "게시일";
    const dateValue = document.createElement("dd");
    dateValue.textContent = formatDate(record.published_at);
    const durationTerm = document.createElement("dt");
    durationTerm.textContent = "재생 시간";
    const durationValue = document.createElement("dd");
    durationValue.textContent = formatDuration(record.duration_seconds);
    meta.append(dateTerm, dateValue);
    if (record.preacher) {
      const preacherTerm = document.createElement("dt");
      preacherTerm.textContent = "설교자";
      const preacherValue = document.createElement("dd");
      preacherValue.textContent = record.preacher;
      meta.append(preacherTerm, preacherValue);
    }
    if (record.category) {
      const categoryTerm = document.createElement("dt");
      categoryTerm.textContent = "분류";
      const categoryValue = document.createElement("dd");
      categoryValue.textContent = record.category;
      meta.append(categoryTerm, categoryValue);
    }
    meta.append(durationTerm, durationValue);

    const link = document.createElement("a");
    link.className = "source-link";
    link.href = record.canonical_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "WATV 원문 페이지 열기 ↗";

    article.append(heading, meta, link);
    list.append(article);
  }
  searchStatus.textContent = `${records.length}건의 검색 결과가 있습니다.`;
}

async function start() {
  try {
    const response = await fetch("./data/sermons.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const dataset = await response.json();
    if (!Array.isArray(dataset.records)) throw new Error("records 배열이 없습니다.");

    const records = dataset.records
      .filter(item => typeof item.title === "string" && typeof item.canonical_url === "string")
      .sort((a, b) => (b.published_at || "").localeCompare(a.published_at || ""));

    datasetDate.textContent = `메타데이터 갱신일: ${dataset.updated_at || "미확인"} · 검색 데이터 ${records.length}건`;

    function update() {
      const term = query.value.trim().toLocaleLowerCase("ko-KR");
      const matches = records.filter(record => record.title.toLocaleLowerCase("ko-KR").includes(term));
      render(matches, records.length);
      clearButton.hidden = query.value.length === 0;
    }

    query.addEventListener("input", update);
    clearButton.addEventListener("click", () => {
      query.value = "";
      update();
      query.focus();
    });
    update();
  } catch (error) {
    count.textContent = "오류";
    list.replaceChildren();
    const message = document.createElement("p");
    message.className = "empty error";
    message.textContent = "설교 목록을 불러오지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요.";
    list.append(message);
    searchStatus.textContent = "설교 목록을 불러오지 못했습니다.";
    console.error("Metadata load failed:", error);
  }
}

start();
