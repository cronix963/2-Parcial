import { CardHeader } from '../molecules/CardHeader';
import { CardFooter } from '../molecules/CardFooter';

export const JiraCard = ({ data, status }) => (
  <div className={`jira-card status-${status}`}>
    <CardHeader 
      number={data.number} 
      title={data.title} 
      ticketId={data.ticketId} 
    />
    <div className="card-body">
      <p>{data.description}</p>
    </div>
    <CardFooter date={data.updatedAt} />
  </div>
);