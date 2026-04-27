export const NoteSection = ({ sectionTitle, children }) => (
  <div className="note-section">
    <div className="note-section-title">{sectionTitle}</div>
    {children}
  </div>
);