import { useParams } from "react-router-dom";
import db from "../../../data/db.json";

function ArticlesDetail() {
  const { id } = useParams();
  const article = db.articles.find((item) => String(item.id) === String(id));

  return (
    <div>
      {!article && <h3>Article not found</h3>}

      {article && (
        <>
          <img src={article.image} alt={article.title} height="300" />
          <h2>Title: {article.title}</h2>
          <p>
            Author: <i>{article.author}</i>
          </p>
          <p>{article.body}</p>
        </>
      )}
    </div>
  );
}

export default ArticlesDetail;
