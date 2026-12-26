import React from 'react';
import { Button, Card } from 'antd';

function PostCard({ post, onDelete }) {
  const formattedDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(post.createdAt);

  return (
    <Card className="post-card" variant="borderless">
      <div className="post-card-top">
        <span className="post-dot" aria-hidden="true" />
        <time className="post-date" dateTime={post.createdAt.toISOString()}>
          {formattedDate}
        </time>
      </div>
      <h3>{post.title}</h3>
      <p className="post-description">{post.description}</p>
      <div className="post-card-footer">
        <span className="post-label">ЗАПИСЬ</span>
        <Button
          className="delete-button"
          type="text"
          danger
          onClick={onDelete}
          aria-label={`Удалить пост «${post.title}»`}
        >
          Удалить <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </Card>
  );
}

export default PostCard;
