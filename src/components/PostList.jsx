import React from 'react';
import { Empty } from 'antd';
import PostCard from './PostCard.jsx';

const postCountForms = {
  one: 'пост',
  few: 'поста',
  many: 'постов',
  other: 'постов',
};

function PostList({ posts, onRequestDelete }) {
  const postCountForm = new Intl.PluralRules('ru-RU').select(posts.length);

  return (
    <section className="posts-section" aria-labelledby="posts-heading">
      <div className="posts-heading-row">
        <h2 id="posts-heading">Ваши посты</h2>
        <span className="post-count">
          {posts.length} {postCountForms[postCountForm]}
        </span>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                Здесь пока пусто
                <br />
                Добавьте первый пост — он появится здесь.
              </span>
            }
          />
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={() => onRequestDelete(post)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default PostList;
