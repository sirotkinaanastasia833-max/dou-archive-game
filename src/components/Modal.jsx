import './Modal.css';
import starIcon from '../assets/star.svg';

export default function Modal({ title, children, actions, image, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          {onClose && (
            <button className="modal-close" onClick={onClose}>
              ✕
            </button>
          )}
        </div>
        <div className="modal-divider">
          <img src={starIcon} alt="star" className="modal-star"/>
        </div>
        
        {image && (
          <div className="modal-image-wrapper">
            <img 
              src={image} 
              alt="Пример" 
              className="modal-image" 
            />
          </div>
        )}

        {children && <div className="modal-body">{children}</div>}
        
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}