import { useEffect, useState } from 'react';
import Footer from '@components/Footer';
import TaskList from '@components/TaskList';
import NewTaskForm from '@components/NewTaskForm';

let nextId = 0;

type Task = {
    id: number;
    description: string;
    completed: boolean;
    created: Date;
};

function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    useEffect(() => {
        async function loadTasks() {
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/todos',
                );
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data: {
                    id: number;
                    title: string;
                    completed: boolean;
                }[] = await response.json();
                const converted = data.map((item) => ({
                    id: item.id,
                    description: item.title,
                    completed: item.completed,
                    created: new Date(),
                }));
                nextId = Math.max(...converted.map((t) => t.id)) + 1;
                setTasks(converted);
            } catch (error) {
                console.error(error);
            }
        }
        loadTasks();
    }, []);

    function checkTask(id: number) {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t,
            ),
        );
    }

    function deleteTask(id: number) {
        setTasks(tasks.filter((t) => t.id !== id));
    }

    function editTask(id: number, newDescription: string) {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, description: newDescription } : t,
            ),
        );
    }

    function addTask(description: string) {
        const newTask = {
            id: nextId,
            description,
            completed: false,
            created: new Date(),
        };
        nextId++;

        setTasks([...tasks, newTask]);
    }

    function filterTask() {
        if (filter === 'active') return tasks.filter((t) => !t.completed);
        if (filter === 'completed') return tasks.filter((t) => t.completed);
        return tasks;
    }

    function clearCompleted() {
        setTasks(tasks.filter((t) => !t.completed));
    }

    const activeCount = tasks.filter((t) => !t.completed).length;

    return (
        <>
            <section className="todoapp">
                <header className="header">
                    <h1>todos</h1>
                    <NewTaskForm onAdd={addTask} />
                </header>
                <section className="main">
                    <TaskList
                        tasks={filterTask()}
                        onCheck={checkTask}
                        onDelete={deleteTask}
                        onEdit={editTask}
                    />
                    <Footer
                        filter={filter}
                        onFilterChange={setFilter}
                        clearCompleted={clearCompleted}
                        activeCount={activeCount}
                    />
                </section>
            </section>
        </>
    );
}

export default App;
