export default function ButtonComponent({ children, functionForClick, isActive }) {
    return (
        <button onClick={functionForClick} className={`btn-solid theme-primary ${isActive && 'active-btn'}`}>
            {children}
        </button>
    );
}