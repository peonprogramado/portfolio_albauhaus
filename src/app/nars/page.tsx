"use client";

import React from "react";
import ProjectDetailLayout from "../components/ProjectDetailLayout";

const processSections = [
  {
    title: "Contexto",
    lead:
      "Tras estudiar la comunicación de NARS en redes sociales, junto con otros reels y animaciones de la marca, se definió una dirección visual centrada en transmitir la sensualidad y el lujo asociados a su identidad.",
    body:
      "Como factor diferencial, ambos productos incorporan un cierre magnético. Esta característica se convirtió en el eje conceptual de la campaña, vinculando la seducción con las ideas de magnetismo y atracción.",
    image: {
      src: "/images/nars/contexto-nars.png",
      alt: "Referencias visuales de sensualidad, lujo y magnetismo para la campaña de NARS",
    },
  },
  {
    title: "Problema",
    lead:
      "¿Cómo utilizar el movimiento para despertar la atracción del público hacia el producto?",
    body:
      "La duración reducida y el consumo rápido de las plataformas exigían una imagen inmediata, pero también una revelación progresiva que evitase una presentación convencional.",
  },
  {
    title: "Solución",
    lead:
      "La solución se articuló en dos reels para presentar Explicit Lipstick y Climax Mascara dentro de una nueva campaña digital de NARS.",
    body:
      "Los modelos de ambos productos se crearon y animaron en Blender. Ambas piezas siguieron una estructura narrativa común: revelación del producto, presentación de características, llamada a la acción y cierre de marca. Cada reel adaptó su ritmo y duración al formato, con 30 segundos para el labial y 15 segundos para la máscara.",
    image: {
      src: "/images/nars/phases.png",
      alt: "Estructura temporal de los dos reels de la campaña de NARS",
    },
  },
  {
    title: "Objetivo",
    lead:
      "Crear una pieza capaz de transformar el producto en el centro de una experiencia visual basada en la atracción.",
    body:
      "Traducir la atracción en un recurso visual, utilizando el magnetismo, el movimiento y la tensión para despertar el interés y dirigir la atención hacia el producto.",
    image: {
      src: "/images/aketchreels.png",
      alt: "Bocetos del storyboard de las piezas de NARS",
      caption:
        "Se realizó una exploración exhaustiva mediante la iteración de escenas en un storyboard, con el objetivo de encontrar la secuencia visual capaz de transmitir la sensación de atracción, tensión y magnetismo.",
    },
  },
  {
    title: "Prospectiva",
    lead:
      "El sistema visual puede extenderse a otros productos y campañas digitales, utilizando diferentes comportamientos físicos como recurso narrativo.",
    body:
      "La propuesta podría evolucionar hacia piezas interactivas, experiencias web o contenidos generativos donde el movimiento responda a la interacción del usuario.",
  },
];

export default function NarsPage() {
  return (
    <ProjectDetailLayout
      title="NARS"
      client="Proyecto Personal"
      tags={["Sensorial", "Provocador", "3D"]}
      projectTitle="Gráficas animadas para redes sociales de la marca NARS"
      caseMeta={{
        role: "Diseñador de movimiento y artista 3D",
        roleEn: "Motion designer and 3D artist",
        developmentTime: "3 semanas",
        developmentTimeEn: "3 weeks",
        tools: "Blender, After Effects",
        award: "Selected Projects - Selekted 2025",
        awardEn: "Selected Projects - Selekted 2025",
      }}
      processSections={processSections}
      description={
        <p>
          Proyecto ficticio de Motion Graphics para NARS Explicit Lipstick y Climax Mascara. La propuesta utiliza simulaciones físicas y magnetismo para presentar los productos como objetos de deseo, construyendo una narrativa visual basada en la atracción, el misterio y la tensión.
        </p>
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
          <source src="/video/nars/mockupsi.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/0068.png"
            alt="NARS - Primera imagen del grid"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/nars/0013 (1).png"
            alt="NARS Stories"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/0110 (1).png"
            alt="NARS - Imagen 1"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="animate-element overflow-hidden rounded-2xl aspect-[3/4]">
          <img
            src="/images/nars/animacionfeedsi.gif"
            alt="NARS Reel Animation"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </ProjectDetailLayout>
  );
}
