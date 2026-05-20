import { useMemo, useState } from "react";
import "./App.css";

const initialTerms = [
  {
    id: 1,
    term: "IAM",
    meaning: "AWSリソースへのアクセス権限を管理するサービス",
    category: "セキュリティ",
    wrongCount: 0,
  },
  {
    id: 2,
    term: "EC2",
    meaning: "AWS上で仮想サーバーを作成・利用できるサービス",
    category: "コンピューティング",
    wrongCount: 0,
  },
  {
    id: 3,
    term: "S3",
    meaning: "画像やファイルなどを保存できるオブジェクトストレージサービス",
    category: "ストレージ",
    wrongCount: 0,
  },
  {
    id: 4,
    term: "VPC",
    meaning: "AWS上に自分専用の仮想ネットワークを作るサービス",
    category: "ネットワーク",
    wrongCount: 0,
  },
];

function App() {
  const [terms, setTerms] = useState(() => {
    const saved = localStorage.getItem("awsTerms");
    return saved ? JSON.parse(saved) : initialTerms;
  });

  const [term, setTerm] = useState("");
  const [meaning, setMeaning] = useState("");
  const [category, setCategory] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [result, setResult] = useState("");

  const saveTerms = (newTerms) => {
    setTerms(newTerms);
    localStorage.setItem("awsTerms", JSON.stringify(newTerms));
  };

  const addTerm = () => {
    if (!term || !meaning || !category) return;

    const newTerm = {
      id: Date.now(),
      term,
      meaning,
      category,
      wrongCount: 0,
    };

    saveTerms([newTerm, ...terms]);
    setTerm("");
    setMeaning("");
    setCategory("");
  };

  const deleteTerm = (id) => {
    saveTerms(terms.filter((item) => item.id !== id));
  };

  const quizTerm = useMemo(() => {
    if (terms.length === 0) return null;
    return terms[Math.floor(Math.random() * terms.length)];
  }, [terms, result]);

  const choices = useMemo(() => {
    if (!quizTerm) return [];

    const wrongChoices = terms
      .filter((item) => item.id !== quizTerm.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((item) => item.meaning);

    return [quizTerm.meaning, ...wrongChoices].sort(() => Math.random() - 0.5);
  }, [quizTerm, terms]);

  const checkAnswer = () => {
    if (!selectedAnswer || !quizTerm) return;

    if (selectedAnswer === quizTerm.meaning) {
      setResult("正解！");
    } else {
      setResult(`不正解。正解は「${quizTerm.meaning}」です。`);

      const updatedTerms = terms.map((item) =>
        item.id === quizTerm.id
          ? { ...item, wrongCount: item.wrongCount + 1 }
          : item
      );

      saveTerms(updatedTerms);
    }

    setSelectedAnswer("");
  };

  const weakTerms = terms.filter((item) => item.wrongCount > 0);

  return (
    <div className="container">
      <h1>AWS Term Quiz</h1>
      <p className="subtitle">
        AWS用語を登録し、4択問題で復習できるアプリ
      </p>

      <div className="dashboard">
        <div className="summary-card">
          <h2>{terms.length}</h2>
          <p>登録用語数</p>
        </div>

        <div className="summary-card">
          <h2>{weakTerms.length}</h2>
          <p>復習が必要な用語</p>
        </div>
      </div>

      <div className="card">
        <h2>用語を追加</h2>

        <input
          type="text"
          placeholder="用語 例：CloudFront"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />

        <input
          type="text"
          placeholder="カテゴリ 例：ネットワーク"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <textarea
          placeholder="意味 例：コンテンツを高速配信するCDNサービス"
          value={meaning}
          onChange={(e) => setMeaning(e.target.value)}
        />

        <button onClick={addTerm}>追加する</button>
      </div>

      <div className="card quiz-card">
        <h2>4択クイズ</h2>

        {terms.length >= 4 && quizTerm ? (
          <>
            <p className="question">
              <strong>{quizTerm.term}</strong> の説明として正しいものは？
            </p>

            {choices.map((choice) => (
              <label className="choice" key={choice}>
                <input
                  type="radio"
                  name="answer"
                  value={choice}
                  checked={selectedAnswer === choice}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                />
                {choice}
              </label>
            ))}

            <button onClick={checkAnswer}>回答する</button>

            {result && <p className="result">{result}</p>}
          </>
        ) : (
          <p>4択問題を作るには、用語を4つ以上登録してください。</p>
        )}
      </div>

      <div className="card">
        <h2>復習リスト</h2>

        {weakTerms.length === 0 ? (
          <p>現在、復習が必要な用語はありません。</p>
        ) : (
          weakTerms
            .sort((a, b) => b.wrongCount - a.wrongCount)
            .map((item) => (
              <div className="weak-item" key={item.id}>
                <strong>{item.term}</strong>
                <p>{item.meaning}</p>
                <span>間違えた回数：{item.wrongCount}回</span>
              </div>
            ))
        )}
      </div>

      <div className="card">
        <h2>登録済み用語</h2>

        {terms.map((item) => (
          <div className="term-item" key={item.id}>
            <div>
              <h3>{item.term}</h3>
              <p>{item.meaning}</p>
              <span>{item.category}</span>
            </div>

            <button className="delete" onClick={() => deleteTerm(item.id)}>
              削除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;