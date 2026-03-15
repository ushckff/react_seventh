import "./App.css";
import Modal from "./Modal";

function App() {
  return (
    <>
      <main className="container">
        <Modal title="Подтверждение действия">
          <p>Вы уверены, что хотите удалить файл?</p>
          <button>Да</button>
          <button>Нет</button>
        </Modal>
      </main>
    </>
  );
}

export default App;
