import './App.css';
import { JiraCard } from './components/organisms/JiraCard';
import { NoteSection } from './components/templates/NoteSection';

function App() {
  const cardData = {
    number: 1,
    title: "Agenda/Topic",
    ticketId: "SAAS-0000",
    description: "Description of what is done here",
    updatedAt: "3/8/2020"
  };

  return (
    <div className="app-container">
      <NoteSection sectionTitle="helper/note/active">
        <JiraCard data={cardData} status="active" />
      </NoteSection>

      <NoteSection sectionTitle="helper/note/future">
        <JiraCard data={cardData} status="future" />
      </NoteSection>

      <NoteSection sectionTitle="helper/note/completed">
        <JiraCard data={cardData} status="completed" />
      </NoteSection>
    </div>
  );
}

export default App;