"use client";

import React from "react";
import Icon from "@mdi/react";
import { mdiArrowRight } from "@mdi/js";
import ProjectDetailLayout from "../components/ProjectDetailLayout";

const processSections = [
  {
    title: "Contexto",
    lead:
      "EyeCanvas nació durante la hackathon Learn AR with SPECS, un reto de dos semanas para explorar el diseño de un canvas colaborativo en gafas inteligentes.",
    body:
      "Los talleres permitieron conocer Lens Studio y plantear si una herramienta como FigJam o Miro podía funcionar en este dispositivo.",
    image: {
      src: "/images/eyecanvas/EyeCanvas · Venn diagram.png",
      alt: "Diagrama conceptual que combina un canvas colaborativo y unas gafas inteligentes",
    },
  },
  {
    title: "Investigación",
    lead:
      "El proceso comenzó con desk research y el análisis de proyectos similares, guías técnicas, investigaciones UX y casos de estudio.",
    body:
      "La investigación permitió comprender las posibilidades y limitaciones del dispositivo y definir la pregunta central del proyecto.",
    image: {
      src: "/images/eyecanvas/EyeCanvas · Information Architecture.png",
      alt: "Arquitectura de información de EyeCanvas",
    },
  },
  {
    title: "Problema",
    lead:
      "¿Cómo adaptar un canvas colaborativo para que resulte útil y fácil de usar en unas gafas inteligentes?",
    body:
      "El cambio de medio obligó a reconsiderar la posición de las herramientas, la selección de notas, la cantidad de información visible y la legibilidad sobre fondos físicos cambiantes.",
  },
  {
    title: "Solución",
    lead:
      "La propuesta lleva el canvas al espacio físico de trabajo para organizar ideas alrededor de una mesa compartida y situar notas junto a los objetos que el equipo está analizando.",
    body: (
      <div className="space-y-9">
        <div className="overflow-hidden rounded-2xl bg-black">
          <img
            src="/images/eyecanvas/lines.png"
            alt="Análisis de la interfaz espacial de EyeCanvas"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>

        <div>
          <h4 className="font-semibold text-black">UI adaptation</h4>
          <p className="mt-2">
            Las notas necesitaban espacio y las herramientas debían ser fáciles
            de localizar sin ocupar el campo de visión. Las preguntas sobre la
            posición de la barra, el estado de selección y la cantidad de
            información visible guiaron la adaptación de la UI.
          </p>
          <p className="mt-4">
            Las acciones secundarias, incluido el guardado, se colocaron en un
            menú lateral. Al seleccionar una nota aparecían las acciones de
            edición correspondientes. Un contorno marcaba la selección y los
            botones se oscurecían y aumentaban el grosor de su borde al
            pulsarlos.
          </p>
          <p className="mt-4">
            La paleta combina texto claro, colores de acento, etiquetas e iconos
            para responder a fondos físicos cambiantes. El contraste del texto
            y de los controles esenciales se revisó tomando como referencia
            WCAG 2.2 AA.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-black">
          <img
            src="/images/eyecanvas/EyeCanvas ·wireframe.png"
            alt="Wireframe del menú circular y el menú secundario de EyeCanvas"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>

        <div>
          <h4 className="font-semibold text-black">
            Response to physical environment
          </h4>
          <p className="mt-2">
            Las notas pueden situarse junto a las partes del objeto a las que se
            refieren. Durante la colocación, una animación muestra el canvas
            adaptándose a la superficie para comunicar que la interacción ha
            sido reconocida.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-black">
          <img
            src="/images/eyecanvas/1_tCq-QDYJ9fpkNjUzCunAJw.webp"
            alt="Canvas de EyeCanvas situado sobre una pared real"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>
      </div>
    ),
  },
  {
    title: "Colaboración",
    lead:
      "El espacio de trabajo permite compartir canvases y vincular tableros relacionados para conectar el trabajo detallado con el proyecto general.",
    body:
      "Los equipos pueden guardar versiones, comparar propuestas, intercambiar feedback y recuperar decisiones anteriores. Las pruebas futuras deberán comprobar la identificación de notas y la legibilidad desde distintos ángulos.",
    image: {
      src: "/images/eyecanvas/1__FbxErsUmDskTF5amyB3bw.webp",
      alt: "Propuesta de modo colaborativo de EyeCanvas",
    },
  },
  {
    title: "Próximos pasos",
    lead:
      "EyeCanvas permitió explorar cómo adaptar herramientas conocidas a nuevas condiciones de espacio, visibilidad e interacción.",
    body:
      "El proyecto se desarrolló durante dos semanas de hackathon. La siguiente fase requiere nuevas pruebas con gafas SPECS reales.",
  },
];

const resourceLinkClass =
  "group flex w-full items-center justify-between gap-5 rounded-full border border-black px-5 py-3 text-base font-normal text-black transition-colors hover:bg-black hover:text-white sm:text-lg lg:w-3/4";

export default function EyeCanvasPage() {
  return (
    <ProjectDetailLayout
      title="EyeCanvas"
      client="Learn AR with SPECS Hackathon"
      clientLabel="Contexto"
      tags={["Spatial UX", "Smart glasses", "UI/UX"]}
      projectTitle="Canvas colaborativo para gafas inteligentes"
      caseMeta={{
        role: "Diseñador y desarrollador",
        roleEn: "Designer and developer",
        developmentTime: "2 semanas",
        developmentTimeEn: "2 weeks",
        tools: "Figma, Lens Studio, OpenAI API",
      }}
      processSections={processSections}
      description={
        <div>
          <p>
            EyeCanvas nos ayudó a explorar cómo un canvas colaborativo podía
            adaptarse a unas gafas inteligentes. Las herramientas conocidas
            necesitaban nuevos enfoques para el espacio, la visibilidad y la
            interacción, especialmente al conectar ideas compartidas con
            objetos físicos.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="https://medium.com/@albaantondesign/is-it-possible-to-adapt-a-collaborative-canvas-for-smart-glasses-b418c4311364?sharedUserId=albaantondesign"
              target="_blank"
              rel="noopener noreferrer"
              className={resourceLinkClass}
            >
              <span>Artículo en Medium</span>
              <Icon
                path={mdiArrowRight}
                size={1}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://github.com/AEduGV/App-GafasAR-SmartCanvas"
              target="_blank"
              rel="noopener noreferrer"
              className={resourceLinkClass}
            >
              <span>Repositorio de GitHub</span>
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
      <div className="animate-element overflow-hidden rounded-2xl bg-black aspect-video">
        <video
          className="block h-full w-full object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/images/eyecanvas/thumbnail1.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <div className="animate-element overflow-hidden rounded-2xl bg-black aspect-video">
        <iframe
          className="h-full w-full"
          src="https://www.youtube.com/embed/ujc6z63DpZg?start=4"
          title="Prototipo de EyeCanvas"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </ProjectDetailLayout>
  );
}
