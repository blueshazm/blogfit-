import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface PostCardProps {
  id: number;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  categoryColor: string;
}

const PostCard = ({ id, image, category, title, excerpt, date, readTime, categoryColor }: PostCardProps) => {
  return (
    <Link to={`/post/${id}`}>
      <article className="group comic-border bg-card rounded-lg overflow-hidden cursor-pointer">
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute top-4 left-4 ${categoryColor} text-white px-4 py-2 rounded font-black uppercase text-xs tracking-wider shadow-lg`}>
          {category}
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-2xl font-black leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground font-medium line-clamp-2">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 font-semibold">
              <Calendar className="h-4 w-4" />
              {date}
            </span>
            <span className="flex items-center gap-1 font-semibold">
              <Clock className="h-4 w-4" />
              {readTime}
            </span>
          </div>
          
          <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </article>
    </Link>
  );
};

export default PostCard;
