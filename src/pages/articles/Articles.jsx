import { NavLink } from 'react-router-dom'
import db from '../../../data/db.json'

function Articles() {
  const articles = db.articles

  return (
    <div className='article-container'>
        {articles && articles.map((article) => {
            return(
                <div className='card' key={article.id}>
                    <h3>{article.title}</h3>
                    <p>
                        <i>{article.author}</i>
                    </p>
                    <NavLink to={`/articles/${article.id}`}>Read More</NavLink>
                </div>
            )
        })}
    </div>
  )
}

export default Articles
