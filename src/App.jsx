import React, { useState } from 'react';
import { Layout } from 'antd';
import PostForm from './components/PostForm.jsx';
import PostList from './components/PostList.jsx';
import DeletePostModal from './components/DeletePostModal.jsx';

const { Content } = Layout;

function App() {
  const [posts, setPosts] = useState([]);
  const [postToDelete, setPostToDelete] = useState(null);

  const addPost = ({ title, description }) => {
    const post = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date(),
    };
    setPosts((currentPosts) => [post, ...currentPosts]);
  };

  const confirmDelete = () => {
    if (!postToDelete) return;

    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postToDelete.id),
    );
    setPostToDelete(null);
  };

  return (
    <Layout className="app-layout">
      <Content className="page-shell">
        <header className="page-header">
          <span className="eyebrow">ВАШЕ ПРОСТРАНСТВО</span>
          <h1>Посты, которые <span>имеют значение.</span></h1>
          <p>Собирайте идеи и делитесь тем, что важно именно вам.</p>
        </header>

        <main>
          <PostForm onAddPost={addPost} />
          <PostList posts={posts} onRequestDelete={setPostToDelete} />
        </main>
        <footer className="page-footer">Ваши идеи — в одном месте.</footer>
      </Content>

      <DeletePostModal
        post={postToDelete}
        onCancel={() => setPostToDelete(null)}
        onConfirm={confirmDelete}
      />
    </Layout>
  );
}

export default App;
