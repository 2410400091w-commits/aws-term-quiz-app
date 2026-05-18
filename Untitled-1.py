import { useState } from "react";
import "./App.css";

function App() {
  const [records, setRecords] = useState([]);
  const [subject, setSubject] = useState("");
  const [time, setTime] = useState("");
  const [memo, setMemo] = useState("");

  const addRecord = () => {
    if (!subject || !time) return;

    const newRecord = {
      id: Date.now(),
      subject,
      time: Number(time),
      memo,
      date: new Date().toLocaleDateString(),
    };

    setRecords([newRecord, ...records]);

    setSubject("");
    setTime("");
    setMemo("");
  };

  const deleteRecord = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  const totalTime = records.reduce(
    (sum, record) => sum + record.time,
    0
  );

  return (
    <div className="container">
      <h1>Study Record App</h1>

      <p className="subtitle">
        学習内容と学習時間を記録するアプリ
      </p>

      <div className="card">
        <input
          type="text"
          placeholder="学習内容（例：AWS IAM）"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="number"
          placeholder="学習時間（分）"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <textarea
          placeholder="メモ"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />

        <button onClick={addRecord}>
          記録する
        </button>
      </div>

      <div className="summary">
        <h2>合計学習時間：{totalTime}分</h2>
        <p>記録数：{records.length}件</p>
      </div>

      <div className="records">
        {records.map((record) => (
          <div className="record" key={record.id}>
            <h3>{record.subject}</h3>

            <p>
              {record.time}分 / {record.date}
            </p>

            <p>{record.memo}</p>

            <button
              className="delete"
              onClick={() => deleteRecord(record.id)}
            >
              削除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6f8;
}

.container {
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
}

h1 {
  text-align: center;
}

.subtitle {
  text-align: center;
  color: #666;
}

.card,
.summary,
.record {
  background: white;
  padding: 20px;
  margin-top: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

input,
textarea {
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  box-sizing: border-box;
}

textarea {
  min-height: 80px;
}

button {
  margin-top: 12px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background-color: #2563eb;
  color: white;
  cursor: pointer;
}

button:hover {
  opacity: 0.9;
}

.delete {
  background-color: #dc2626;
}