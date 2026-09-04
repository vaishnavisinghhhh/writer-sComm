import { Outlet } from 'react-router-dom';

export default function SanctuaryLayout() {
  return (
    <div className='sanctuary-layout'>
      <main><Outlet /></main>
    </div>
  );
}
