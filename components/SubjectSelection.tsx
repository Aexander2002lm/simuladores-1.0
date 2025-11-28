import React from 'react';
import { Subject } from '../types';
import { SUBJECTS } from '../constants';
import { GraduationCap } from 'lucide-react';

interface SubjectSelectionProps {
  onSelectSubject: (subject: Subject) => void;
}

const SubjectSelection: React.FC<SubjectSelectionProps> = ({ onSelectSubject }) => {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full shadow-inner">
            <GraduationCap className="w-16 h-16 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4 tracking-tight">
          Simulador Académico Integrado
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
          Selecciona una asignatura para comenzar tu práctica. Cada intento consta de 
          <strong> 10 preguntas aleatorias</strong> del banco de temas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SUBJECTS.map((subject) => {
          const Icon = subject.icon;
          return (
            <button
              key={subject.id}
              onClick={() => onSelectSubject(subject)}
              className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl dark:shadow-none dark:hover:bg-gray-750 transition-all duration-300 transform hover:-translate-y-1 text-left border border-gray-100 dark:border-gray-700"
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${subject.color}`} />
              
              <div className="p-6 md:p-8">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${subject.color} bg-opacity-10 dark:bg-opacity-20 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {subject.name}
                </h3>
                
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {subject.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                    {subject.questions.length} Preguntas
                  </span>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                    Iniciar &rarr;
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectSelection;