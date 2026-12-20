import React from 'react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "BMS School Gallery | School Events & Activities in Bansi",
  description: "Explore memorable moments of BMS School, featuring school events, cultural activities, sports, celebrations, and students' achievements. ",
};

export default function gallery() {
  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
      alt: "Students studying in modern classrooms at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      alt: "Students participating in classroom interactive learning at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
      alt: "Students exploring books and resources in the library at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
      alt: "Students collaborating on a group project at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800",
      alt: "Students engaged in science laboratory experiments at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
      alt: "Students attending an informative lecture at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      alt: "Students enjoying outdoor sports and playground activities at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
      alt: "Students focused on computer lab practical sessions at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      alt: "Students working on digital learning tools at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1510531704581-5b2870972060?auto=format&fit=crop&q=80&w=800",
      alt: "Students participating in cultural and extracurricular events at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
      alt: "Dedicated teachers guiding students during class at BMS School Bansi",
    },
    {
      src: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=800",
      alt: "Students celebrating school annual function and achievements at BMS School Bansi",
    },
  ];

  return (
    <>
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold py-10 fade-in-up">Our Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
        {galleryItems.map((item, index) => (
          <div key={index} className="relative h-64 overflow-hidden rounded-2xl shadow-md fade-in-up">
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
    </>
  )
}
