CREATE TABLE blogs (
	id SERIAL PRIMARY KEY,
	author TEXT,
	url TEXT NOT NULL,
	title TEXT NOT NULL,
	likes INTEGER DEFAULT 0
);

INSERT INTO blogs (title, author, url)
VALUES ('Introduction to Docker and Containerization', 'David Miller', 'https://cloudbasics.net'),
('How to Secure Your REST APIs', 'Jessica Taylor', 'https://cyberguard.blog');

SELECT * FROM blogs;