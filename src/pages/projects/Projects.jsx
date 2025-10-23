// components/ScrollComponent.js
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Projects.module.css';
import Example from '../example/Example';
import Navbar from '../navBar/NavBar';
import Pets from '../../components/pets/Pets';

gsap.registerPlugin(ScrollTrigger);

const ScrollComponent = () => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    sectionRefs.current.forEach((section, index) => {
      // Анимация сдвига при попадании в поле зрения
      gsap.fromTo(
        section,
        {
          opacity: 0, // Изначально скрыто
          x: index % 2 === 0 ? 200 : -200, // Начальный сдвиг (вправо или влево)
        },
        {
          opacity: 1, // Конечная прозрачность
          x: 0, // Конечная позиция (по центру)
          scrollTrigger: {
            trigger: section,
            start: 'top 80%', // Анимация начинается при попадании в область видимости
            end: 'top 20%',
            markers: false, // Отключаем маркеры (для отладки можно включить)
            once: true, // Анимация будет выполнена только один раз
          },
        }
      );
    });
  }, []);

  return (
    <div className={styles.container}>
      <div
        ref={(el) => sectionRefs.current.push(el)}
        className={styles.section}
      >
        <Pets
          name="Hollow Knight project"
          imageSrc="/images/hk.jpg"  // путь к картинке
          description="Мой первый pet-проект сделанный в geeks, по моей любимой игре hollow knight"
          href="https://github.com/Skrilz73621/hollow-Knight/tree/master/project" // куда открывать при клике
        />
      </div>

      <div
        ref={(el) => sectionRefs.current.push(el)}
        className={styles.section}
      >
        <Pets
          name="Modistka | Adeli_look marketplace"
          imageSrc="/images/modistka.png"
          description="Интернет маркетплейс для Modistka и ее вещей. На основе django/python/postgreSQL."
          href="https://github.com/adilet0000/Django_Adults_Project"
        />
      </div>

      <div
        ref={(el) => sectionRefs.current.push(el)}
        className={styles.section}
      >
        <Pets
          name="eMenu"
          imageSrc="/images/emenu.png"
          description="Приложение для онлайн заказов для ресторана. Был сделан для хакатона (Только для телефонов)"
          href="https://github.com/adilet0000/eMenu"
        />
      </div>

      <div
        ref={(el) => sectionRefs.current.push(el)}
        className={styles.section}
      >
        <Pets
          name="Computer Club project"
          imageSrc="/images/pcc.png"
          description="Вебсайт для компьютерного клуба с шикарным дизайном и наполненностью."
          href="https://iziplayclub.ru/"
        />
      </div>

      <Example id="particles" backgroundColor="#003b46" particleColor="#c4dfe6" />
    </div>

  );
};

export default ScrollComponent;
