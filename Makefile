.PHONY: build-all up stop zip

build-all:
	docker build -t quiz-backend:local ./backend
	docker build -t quiz-frontend:local ./frontend

up:
	docker-compose up --build

stop:
	docker-compose down

zip:
	python3 -c "import shutil; shutil.make_archive('quiz-builder-fullstack','zip','.')"
