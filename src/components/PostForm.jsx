import React, { useState } from 'react';
import { Button, Card, Input } from 'antd';

const { TextArea } = Input;

function PostForm({ onAddPost }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddPost({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <Card className="form-card" variant="borderless">
      <div className="section-heading">
        <div>
          <span className="section-kicker">НОВАЯ ЗАПИСЬ</span>
          <h2>Поделитесь мыслью</h2>
        </div>
        <span className="heading-mark" aria-hidden="true">✳</span>
      </div>

      <form className="post-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="post-title">Заголовок</label>
        <Input
          id="post-title"
          className="post-input"
          placeholder="Например, идея на сегодня"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          required
        />

        <label className="field-label description-label" htmlFor="post-description">
          Описание
        </label>
        <TextArea
          id="post-description"
          className="post-input post-textarea"
          placeholder="Расскажите немного подробнее..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          autoSize={{ minRows: 3, maxRows: 6 }}
          maxLength={1000}
          required
        />

        <div className="form-actions">
          <span className="form-hint">Оба поля обязательны</span>
          <Button
            className="add-button"
            type="primary"
            htmlType="submit"
            disabled={!title.trim() || !description.trim()}
          >
            <span aria-hidden="true">＋</span> Добавить пост
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default PostForm;
