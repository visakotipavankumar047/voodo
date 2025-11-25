// @/app/movie/[id]/page.tsx
"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Movie {
  _id: string;
  title: string;
  description: string;
  posterUrl: string;
  showtimes: string[];
}

interface MovieDetailsPageProps {
  params: {
    id: string;
  };
}

const MovieDetailsPage: React.FC<MovieDetailsPageProps> = ({ params }) => {
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`/api/movies/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setMovie(data);
        } else {
          console.error('Failed to fetch movie');
        }
      } catch (error) {
        console.error('Error fetching movie:', error);
      }
    };

    fetchMovie();
  }, [params.id]);

  if (!movie) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row">
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            width={500}
            height={750}
            className="w-full md:w-1/3 rounded-lg"
          />
          <div className="md:ml-8 mt-4 md:mt-0">
            <h1 className="text-4xl font-bold">{movie.title}</h1>
            <p className="text-lg mt-4">{movie.description}</p>
            <h2 className="text-2xl font-bold mt-8">Showtimes</h2>
            <div className="flex flex-wrap mt-4">
              {movie.showtimes.map((time) => (
                <div
                  key={time}
                  className="bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 rounded-lg px-4 py-2 mr-4 mb-4"
                >
                  {time}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MovieDetailsPage;
