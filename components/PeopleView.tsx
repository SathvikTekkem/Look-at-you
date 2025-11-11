import React from 'react';
import { Person } from '../types';

interface PeopleViewProps {
  people: Person[];
  onSelectPerson: (personId: number) => void;
}

const PeopleView: React.FC<PeopleViewProps> = ({ people, onSelectPerson }) => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-white mb-6">People</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {people.map((person) => (
          <div
            key={person.id}
            onClick={() => onSelectPerson(person.id)}
            className="cursor-pointer group flex flex-col items-center text-center"
          >
            <div className="w-32 h-32 relative overflow-hidden rounded-full shadow-lg border-2 border-gray-700 group-hover:border-indigo-500 transition-colors">
              <img
                src={person.faceThumbnailUrl}
                alt={person.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <h3 className="mt-3 font-semibold text-white">{person.name}</h3>
            <p className="text-sm text-gray-400">{person.photoCount} photos</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PeopleView;
