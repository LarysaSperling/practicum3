// import { useState } from "react";
// import "./App.css";
// function App() {
//   const [numbers, setNumbers] = useState([1, -121, 3, -7]);
  
//   function pushOne() {
//     setNumbers([...numbers, -1]);
//   }
//   function filterList() {
//     setNumbers(numbers.filter((number) => number > 0));
//   }
//   return (
//     <div>
//       <button onClick={pushOne}>push one</button>
//       <button onClick={filterList}>filter list</button>
//       <ul>
//         {numbers.map((num) => {
//           return <li key={Math.random()}>{num}</li>;
//         })}
//       </ul>
//     </div>
//   );
// }
// export default App;




// 2.	Создание основной структуры приложения: Разделите интерфейс на три основных компонента: Header, MainContent и Footer.
// 3.	Создание компонента Header: В этом компоненте разместите заголовок вашего сайта. Установите место для ThemeSwitcher в углу заголовка.
// 4.	Создание компонента MainContent: Добавьте в MainContent пару параграфов с заголовками, которые будут варьироваться в стилях в зависимости от темы.
// 5.	Создание компонента Footer: В Footer поместите копирайт и любую другую полезную информацию, которую желаете добавить.
// 6.	Создание компонента ThemeSwitcher: Реализуйте кнопку или переключатель для смены темы. Используйте useState для управления активной темой (light или dark).
// 7.	Управление темами: Создайте объект или используйте CSS переменные для определения цветов и стилей двух тем — светлой и темной. Реализуйте функционал в ThemeSwitcher, который изменяет состояние темы в родительском компоненте (App) при нажатии на переключатель.
// 8.	Передайте выбранную тему во все компоненты (Header, MainContent, Footer) через props.
// 9.	Применение темы к стилям компонентов: В каждом компоненте используйте переданные props темы для определения стилей элементов (например, цвет текста, фона). Реализуйте изменение классов или стилей элементов на основании активной темы.
// 10.	Стилизация элементов: Добавьте необходимые CSS стили или модули для поддержки отображения светлой и темной темы. Убедитесь, что изменение темы динамично обновляет стили всех элементов.

import { useState } from "react";
import Header from "./components/header";
import MainContent from "./components/mainContent";
import Footer from "./components/footer";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app ${theme}`}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <MainContent theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default App;
