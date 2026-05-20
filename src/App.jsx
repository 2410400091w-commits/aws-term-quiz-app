import { useEffect, useState } from "react";
import "./App.css";

const categories = ["IAM", "EC2", "S3", "VPC", "RDS", "CloudFront", "Lambda"];

function App() {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("studyRecords");
    return saved ? JSON.parse(saved) : [];
  });

  const [category, setCategory] = useState("IAM");
  const [time, setTime] = useState("");
  const [correctRate, setCorrectRate] = useState("");
  const [memo, setMemo] = useState("");

  useEffect(() => {
    localStorage.setItem("studyRecords", JSON.stringify(records));
  }, [records]);

  const addRecord = () => {
    if (!time || !correctRate) return;

    const newRecord = {
      id: Date.now(),
      category,
      time: Number(time),
      correctRate: Number(correctRate),
      memo,
      date: new Date().toLocaleDateString(),
    };

    setRecords([newRecord, ...records]);
    setTime("");
    setCorrectRate("");
    setMemo("");
  };

  const deleteRecord = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  const totalTime = records.reduce((sum, record) => sum + record.time, 0);

  const averageCorrectRate =
    records.length === 0
      ? 0
      : Math.round(
          records.reduce((sum, record) => sum + record.correctRate, 0) /
            records.length
        );

  const categoryStats = categories.map((cat) => {
    const filtered = records.filter((record) => record.category === cat);
    const avg =
      filtered.length === 0
        ? null
        : Math.round(
            filtered.reduce((sum, record) => sum + record.correctRate, 0) /
              filtered.length
          );

    return {
      category: cat,
      count: filtered.length,
      avg,
    };
  });

  const weakCategory = categoryStats
    .filter((item) => item.avg !== null)
    .sort((a, b) => a.avg - b.avg)[0];

  return (
    <div className="container">
      <h1>AWS Study Analyzer</h1>
      <p className="subtitle">
        AWS資格学習の時間・正答率・苦手分野を可視化するアプリ
      </p>

      <div className="dashboard">
        <div className="summary-card">
          <h2>{totalTime}分</h2>
          <p>合計学習時間</p>
        </div>

        <div className="summary-card">
          <h2>{averageCorrectRate}%</h2>
          <p>平均正答率</p>
        </div>

        <div className="summary-card">
          <h2>{records.length}件</h2>
          <p>学習記録</p>
        </div>
      </div>

      <div className="suggestion">
        <h2>次に勉強すべき分野</h2>
       {weakCategory && weakCategory.avg < 80 ? (
  <p>
    現在は <strong>{weakCategory.category}</strong> の正答率が
    {weakCategory.avg}% と低めです。次回はこの分野を重点的に復習しましょう。
  </p>
) : weakCategory ? (
  <p>
    全体的に正答率は良好です。次回は新しい分野に進むか、学習時間が少ない分野を復習しましょう。
  </p>
) : (
          <p>まだ分析に必要な記録がありません。まずは学習記録を追加しましょう。</p>
        )}
      </div>

      <div className="card">
        <h2>学習記録を追加</h2>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="学習時間（分）"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          type="number"
          placeholder="正答率（%）"
          value={correctRate}
          onChange={(e) => setCorrectRate(e.target.value)}
        />

        <textarea
          placeholder="メモ 例：IAMロールとポリシーの違いを復習"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />

        <button onClick={addRecord}>記録する</button>
      </div>

      <div className="card">
        <h2>分野別の理解度</h2>

        {categoryStats.map((item) => (
          <div className="bar-row" key={item.category}>
            <span>{item.category}</span>
            <div className="bar-bg">
              <div
                className="bar"
                style={{ width: `${item.avg ?? 0}%` }}
              ></div>
            </div>
            <span>{item.avg === null ? "-" : `${item.avg}%`}</span>
          </div>
        ))}
      </div>

      <div className="records">
        {records.map((record) => (
          <div className="record" key={record.id}>
            <h3>{record.category}</h3>
            <p>
              {record.time}分 / 正答率 {record.correctRate}% / {record.date}
            </p>
            <p>{record.memo}</p>
            <button className="delete" onClick={() => deleteRecord(record.id)}>
              削除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;