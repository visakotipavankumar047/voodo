// @/components/MovieCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface MovieCardProps {
  movie: {
    _id: string;
    title: string;
    posterUrl: string;
  };
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link href={`/movie/${movie._id}`} passHref>
      <motion.div
        className="cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Image
          src={movie.posterUrl}
          alt={movie.title}
          width={500}
          height={750}
          className="rounded-lg"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
        <h3 className="text-lg font-bold mt-2">{movie.title}</h3>
      </motion.div>
    </Link>
  );
};

export default MovieCard;
