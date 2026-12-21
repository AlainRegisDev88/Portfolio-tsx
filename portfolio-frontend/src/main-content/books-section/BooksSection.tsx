import type { CSSProperties } from 'react'
import './BooksSection.css'

type Book = { title: string, author: string, topic: string, stars: number, color: string }

const books: Book[] = [
    { title: 'Principles of Economics', author: 'N. Gregory Mankiw', topic: 'Economics', stars: 5, color: '#7a2e2e' },
    { title: 'Hands-On Machine Learning', author: 'Aurélien Géron', topic: 'AI/ML', stars: 5, color: '#2f4a6b' },
    { title: 'Clean Code', author: 'Robert C. Martin', topic: 'Engineering', stars: 5, color: '#3f5a3a' },
    { title: 'The Lean Startup', author: 'Eric Ries', topic: 'Entrepreneurship', stars: 4, color: '#6b4a2a' },
    { title: 'Deep Work', author: 'Cal Newport', topic: 'Productivity', stars: 5, color: '#3a3a5c' },
    { title: 'Atomic Habits', author: 'James Clear', topic: 'Growth', stars: 5, color: '#5c4a1f' },
    { title: 'Long Walk to Freedom', author: 'Nelson Mandela', topic: 'Leadership', stars: 5, color: '#4a2f4f' },
]

const BooksSection = () => {
    return (
        <section className="section" id="books">
            <div className="sec-header reveal">
                <div className="sec-eyebrow">Continuous Learning</div>
                <h2 className="sec-title">Books & Learning</h2>
                <p className="sec-desc">Knowledge compounds. Every book is an investment in becoming a better engineer and leader.
                </p>
            </div>
            <div className="books-grid reveal">
                {books.map((book) => (
                    <div className="book-card" key={book.title}>
                        <div className="book-cover" style={{ '--cover': book.color } as CSSProperties}>
                            <span className="book-cover-topic">{book.topic}</span>
                            <span className="book-cover-title">{book.title}</span>
                            <span className="book-cover-author">{book.author}</span>
                        </div>
                        <div className="book-info">
                            <div className="book-stars">
                                <span aria-label={`${book.stars} out of 5`}>{'★'.repeat(book.stars)}{'☆'.repeat(5 - book.stars)}</span> · {book.topic}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div
                style={{ marginTop: '40px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '32px', maxWidth: '640px' }}
                className="reveal">
                <div className="sec-eyebrow" style={{ marginBottom: '14px' }}>Learning Philosophy</div>
                <p style={{ color: 'var(--text2)', lineHeight: 1.8, fontSize: '15px' }}>"I build technical solutions to African and global
                    problems using data science and ML, fueled by my passion for learning and helping others. Every skill I
                    acquire is a potential tool in service of something bigger than myself."</p>
            </div>
        </section>
    );
}

export default BooksSection;