const list = document.querySelector("#sermon-list");
const query = document.querySelector("#query");
const count = document.querySelector("#result-count");
const datasetDate = document.querySelector("#dataset-date");

function formatDate(value) {
  if (!value) return "게시일 미확인";
  const [year, month, day] = value.split("-");
  return year && month && day ? `${year}년 ${Number(month)}월 ${Number(day)}일` : value;
}

function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) return "재생 시간 미확인";
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}분 ${String(remainder).padStart(2, "0")}초`;
}

function render(records) {
  list.replaceChildren();
  count.textContent = `${records.length}건`;
  if (records.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "일치하는 제목이 없습니다. 검색어를 바꾸거나 WATV 설교 목록에서 직접 찾아보세요.";
    list.append(empty);
    return;
  }
  for (const record of records) {
    const article = document.createElement("article");
    article.className = "sermon-card";
    const heading = document.createElement("h3");
    heading.textContent = record.title;
    const meta = document.createElement("div");
    meta.className = "meta";
    const date = document.createElement("span");
    date.textContent = formatDate(record.published_at);
    const duration = document.createElement("span");
    duration.textContent = formatDuration(record.duration_seconds);
    meta.append(date, duration);
    const link = document.createElement("a");
    link.className = "source-link";
    link.href = record.canonical_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "WATV 원문 페이지 열기 ↗";
    article.append(heading, meta, link);
    list.append(article);
  }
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
      render(records.filter(record => record.title.toLocaleLowerCase("ko-KR").includes(term)));
    }
    query.addEventListener("input", update);
    update();
  } catch (error) {
    count.textContent = "오류";
    list.replaceChildren();
    const message = document.createElement("p");
    message.className = "empty";
    message.textContent = "설교 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
    list.append(message);
    console.error("Metadata load failed:", error);
  }
}
start();
