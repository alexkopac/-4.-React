import React, { Component } from "react";
import "./styles.css";

const FunctionalBook = () => {
  const book = {
    title: "1984",
    author: "Джордж Орвелл",
    genre: "Антиутопія",
    pages: 328,
    reviews: [
      "Класика, яка ніколи не втрачає актуальності.",
      "Потужний опис тоталітарного суспільства.",
      "Книга, що змушує думати самостійно.",
    ],
  };

  return (
    <div className="book-card functional-card">
      <h2>Завдання 3: Функціональний компонент</h2>
      <hr />
      <h3>{book.title}</h3>
      <p>
        <strong>Автор:</strong> {book.author}
      </p>
      <p>
        <strong>Жанр:</strong> {book.genre}
      </p>
      <p>
        <strong>Сторінок:</strong> {book.pages}
      </p>
      <h4>Відгуки:</h4>
      <ul>
        {book.reviews.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
};

class ClassBook extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "Відьмак: Останнє бажання",
      author: "Анджей Сапковський",
      genre: "Фентезі",
      pages: 384,
      reviews: [
        "Чудовий початок легендарної саги.",
        "Цікаві інтерпретації відомих казок.",
        "Геральт — надзвичайно харизматичний герой.",
      ],
    };
  }

  render() {
    return (
      <div className="book-card class-card">
        <h2>Завдання 4: Класовий компонент</h2>
        <hr />
        <h3>{this.state.title}</h3>
        <p>
          <strong>Автор:</strong> {this.state.author}
        </p>
        <p>
          <strong>Жанр:</strong> {this.state.genre}
        </p>
        <p>
          <strong>Сторінок:</strong> {this.state.pages}
        </p>
        <h4>Відгуки:</h4>
        <ul>
          {this.state.reviews.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default function App() {
  return (
    <div className="container">
      <h1>Бібліотека улюблених книг</h1>
      <FunctionalBook />
      <ClassBook />
    </div>
  );
}
