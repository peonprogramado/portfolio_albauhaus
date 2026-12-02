"use client";

import React from "react";
import Icon from "@mdi/react";
import { mdiArrowRight } from "@mdi/js";
import ProjectDetailLayout from "../components/ProjectDetailLayout";

const processSections = [
  {
    title: "Contexto",
    lead:
      "Bisiona conecta cada año el entorno académico con la realidad profesional a través de conferencias, talleres y actividades en torno al diseño.",
    body: (
      <div className="space-y-5">
        <p>
          Su novena edición plantea la oportunidad de crear una identidad
          vinculada directamente con la comunidad que da forma a la escuela: su
          alumnado.
        </p>
        <p>
          Se comparó Bisiona con otros eventos regionales de diseño y se elaboró
          una matriz de posicionamiento para definir los objetivos y el foco de
          esta edición. El análisis permitió identificar cómo diferenciar el
          encuentro dentro de su contexto y orientar la propuesta hacia una
          identidad más cercana a la comunidad de la escuela.
        </p>
      </div>
    ),
    image: {
      src: "/images/bisiona/matriz-posicionamiento-transparente.png",
      srcEn: "/images/bisiona/matriz-posicionamiento-transparente_EN.png",
      alt: "Matriz de posicionamiento de Bisiona frente a otros eventos de diseño",
      transparent: true,
    },
  },
  {
    title: "Problema",
    lead:
      "Frente al enfoque de ediciones anteriores, el reto consistía en acercar Bisiona a quienes habitan la escuela, creando una identidad desarrollada por y para su comunidad.",
    body:
      "Frente al enfoque de ediciones anteriores, el reto consistía en acercar Bisiona a quienes habitan la escuela, creando una identidad desarrollada por y para su comunidad.",
  },
  {
    title: "Objetivo",
    lead:
      "Inspirar al alumnado mostrando cómo la conexión entre disciplinas abre nuevas oportunidades en el mundo profesional.",
    body:
      "",
    compact: true,
  },
  {
    title: "Investigación",
    lead:
      "El proceso parte del análisis de las distintas disciplinas que conviven en la escuela y de cómo su diversidad podía traducirse en un lenguaje visual común. Cada disciplina se representa mediante una variable del sistema, permitiendo generar resultados diferentes sin perder la coherencia de la identidad.",
    body: (
      <div className="space-y-8">
        <div>
          <h4 className="font-semibold text-black">
            Moodboard y eje creativo
          </h4>
          <p className="mt-2">
            El moodboard permitió definir cinco ejes creativos: tipografía sans
            serif neogrotesca, arte generativo, formas geométricas, tipografías
            variables y repetición de elementos.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <img
            src="/images/bisiona/moodboard.png"
            alt="Moodboard y eje creativo de la identidad de Bisiona"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>

        <div>
          <h4 className="font-semibold text-black">
            Prototipado y desk research para la app de compra de entradas
          </h4>
          <p className="mt-2">
            Para diseñar la app de compra de entradas se aplicó desk research,
            analizando aplicaciones de eventos similares. Se comparó la
            competencia directa e indirecta y se definió un benchmark basado en
            la creatividad, la facilidad de uso, la reserva de asientos y la
            localización del evento.
          </p>
          <p className="mt-4">
            A partir de este análisis se realizaron wireframes de baja fidelidad
            para definir las principales pantallas de la app. Posteriormente,
            se diseñó en Figma un prototipo interactivo para consultar el
            programa y reservar entradas, explorando la arquitectura de
            información, los flujos de navegación y la interacción con el
            evento.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <img
            src="/images/bisiona/wireframes.png"
            alt="Wireframes del prototipo interactivo de Bisiona diseñado en Figma"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    title: "Interacción",
    lead: (
        "La identidad se construye a través de la participación."
     ),
    body: (
      <>
        <span className="block">
          Mediante códigos QR distribuidos por la escuela, el alumnado accede a{" "}
          <em>Crea o teu Bisiona</em>, una herramienta interactiva donde puede
          experimentar con distintas variables y generar su propia composición.
        </span>
        <span className="mt-5 block">
          Cada parámetro representa una de las disciplinas de la escuela,
          convirtiendo cada interacción en una expresión única dentro de un
          mismo sistema visual. Las creaciones pueden compartirse bajo{" "}
          <strong className="font-semibold text-black">#bisiona</strong>, haciendo
          que la participación individual pase a formar parte de una identidad
          colectiva en constante evolución. Los pasos del usuario en la herramienta son los siguientes:
        </span>
        <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-black">
          <li>
            <strong className="font-semibold text-black">Explora:</strong>{" "}
            modifica las variables que definen el sistema visual.
          </li>
          <li>
            <strong className="font-semibold text-black">Crea:</strong> combina
            los parámetros para generar una composición única.
          </li>
          <li>
            <strong className="font-semibold text-black">Comparte:</strong>{" "}
            publica tu creación bajo{" "}
            <span>#bisiona</span>{" "}
            y contribuye a la identidad colectiva del evento.
          </li>
        </ul>
      </>
    ),
    image: {
      src: "/images/bisiona/bisionahashtag.png",
      alt: "Aplicaciones de la identidad participativa de Bisiona bajo el hashtag bisiona",
    },
  },
  {
    title: "Crea tu Bisiona",
    lead:
      "Cada participante crea su propio identificador Bisiona y lo incorpora a la identidad común.",
    body:
      "Herramienta interactiva y responsive desarrollada con HTML, CSS y JavaScript, que utiliza shaders para que el alumnado genere composiciones únicas modificando distintos parámetros visuales. El acceso se realiza mediante códigos QR generados con una herramienta propia en Python, evitando la dependencia de servicios externos.",
    image: {
      src: "/images/bisiona/bisionaexplicacion.png",
      srcEn: "/images/bisiona/bision_en.png",
      alt: "Variaciones de la identidad de Bisiona para las disciplinas de la escuela",
    },
  },
  {
    title: "Prospectiva",
    lead:
      "El sistema puede crecer como un archivo vivo de la comunidad y sus sucesivas ediciones.",
    body:
      "La lógica generativa permite sumar nuevas variables, disciplinas y formatos sin perder reconocimiento, haciendo que la identidad evolucione junto a la escuela.",
  },
];

export default function Bisiona2026Page() {
  return (
    <ProjectDetailLayout
      title="BISIONA"
      client="EASD Pablo Picasso A Coruña"
      tags={["Identidad Viva", "Generativo"]}
      projectTitle="Identidad IX Jornadas de Arte y Diseño EASDPP"
      caseMeta={{
        role: "Diseñador y desarrollador",
        roleEn: "Designer and developer",
        developmentTime: "5 semanas",
        developmentTimeEn: "5 weeks",
        tools: "Figma, HTML, CSS, JavaScript, Python",
      }}
      processSections={processSections}
      description={
        <div>
          <p>
            Bisiona es el encuentro anual de diseño de la EASD Pablo Picasso.
            Para su novena edición, se propone una identidad dinámica que
            evoluciona con la participación activa del alumnado. Cada
            intervención genera una composición única que pasa a formar parte de
            una identidad colectiva y cambiante.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="https://peonprogramado.github.io/Crea-o-teu-Bisiona/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-5 rounded-full border border-black px-5 py-3 text-base font-normal text-black transition-colors hover:bg-black hover:text-white sm:text-lg lg:w-3/4"
            >
              <span>Crea tu Bisiona</span>
              <Icon
                path={mdiArrowRight}
                size={1}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="https://www.figma.com/design/LkqkWGva3U0XSY1Q4Bt70k/proyectoappbisiona_albaanton?node-id=870-4292&t=lg0VacgaIEZle4mb-1"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-5 rounded-full border border-black px-5 py-3 text-base font-normal text-black transition-colors hover:bg-black hover:text-white sm:text-lg lg:w-3/4"
            >
              <span>Prototipo Figma</span>
              <Icon
                path={mdiArrowRight}
                size={1}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      }
    >
      <div className="animate-element overflow-hidden rounded-2xl aspect-[16/10]">
        <video
          className="block h-full w-full object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/video/videobisionasi.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/bisiona/mockupcartelesbisiona.jpg"
            alt="Mockup carteles Bisiona"
            className="h-full w-full object-cover"
            style={{ objectPosition: "35% center" }}
          />
        </div>
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/bisiona/mockuptotebagvariante.jpg"
            alt="Mockup tote bag Bisiona"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="animate-element overflow-hidden rounded-2xl aspect-[16/9]">
        <img
          src="/images/bisiona/MockupIDcardbisionafondonegro.jpg"
          alt="Mockup ID card Bisiona fondo negro"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="animate-element overflow-hidden rounded-2xl aspect-[16/9]">
        <img
          src="/images/bisiona/wristband_bisiona_final.png"
          alt="Wristband Bisiona"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="animate-element overflow-hidden rounded-2xl">
        <video
          className="block h-auto w-full"
          controls
          autoPlay
          muted
          playsInline
          preload="auto"
        >
          <source
            src="/video/Grabación de pantalla 2025-12-31 a las 0.10.31.mov"
            type="video/mp4"
          />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <div className="animate-element overflow-hidden rounded-2xl">
        <img
          src="/images/bisiona/bisionaapp.png"
          alt="Mockup de la aplicación móvil de Bisiona"
          className="block h-auto w-full"
        />
      </div>

      <div className="animate-element overflow-hidden rounded-2xl">
        <video
          className="block h-auto w-full"
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source
            src="/images/bisiona/bisiona-interaccion.mp4"
            type="video/mp4"
          />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>
    </ProjectDetailLayout>
  );
}
