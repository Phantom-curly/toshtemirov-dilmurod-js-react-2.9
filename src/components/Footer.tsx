import TaskFilter from "./TasksFilter";
import type { Filter } from '@/types';

type FooterProps = {
    filter: Filter;
    onFilterChange:(state: Filter) => void;
    clearCompleted:()=>void;
    activeCount: number;
};

function Footer({filter, onFilterChange, clearCompleted, activeCount}: FooterProps) {
    return (
        <footer className="footer">
            <span className="todo-count">{activeCount} items left</span>
            <TaskFilter filter={filter} onFilterChange={onFilterChange} />
            <button className="clear-completed" onClick={clearCompleted}>Clear completed</button>

        </footer>
    );
}

export default Footer;
