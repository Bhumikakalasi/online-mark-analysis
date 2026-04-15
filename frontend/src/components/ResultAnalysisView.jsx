import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ResultAnalysisView = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center bg-white border border-gray-200 rounded-lg shadow-sm">
        <p className="text-gray-500 font-medium">No results data found for this analysis.</p>
      </div>
    );
  }

  // Build chart datasets
  const labels = data.map((d) => d.subjectName);
  
  const chartData = {
    labels,
    datasets: [
      { label: 'O', data: data.map(d => d.O), backgroundColor: '#3b82f6' }, // blue
      { label: 'E', data: data.map(d => d.E), backgroundColor: '#f97316' }, // orange
      { label: 'A', data: data.map(d => d.A), backgroundColor: '#9ca3af' }, // gray
      { label: 'B', data: data.map(d => d.B), backgroundColor: '#eab308' }, // yellow
      { label: 'C', data: data.map(d => d.C), backgroundColor: '#3b82f6' }, // blue 2
      { label: 'D', data: data.map(d => d.D), backgroundColor: '#22c55e' }, // green
      { label: 'F', data: data.map(d => d.F), backgroundColor: '#1e3a8a' }, // dark blue
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Result Analysis (Grade Distribution)' },
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Sl. No</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Course</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Branch</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Semester</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Subject</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Sub. Code</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Name of the Faculty</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">No. of Students</th>
              <th className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 whitespace-nowrap">Feedback Score</th>
              <th colSpan="7" className="px-4 py-3 border border-gray-200 font-semibold text-gray-700 text-center whitespace-nowrap bg-gray-100">Result</th>
            </tr>
            <tr className="bg-gray-100">
              <th colSpan="9" className="border border-gray-200"></th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">O</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">E</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">A</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">B</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">C</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">D</th>
              <th className="px-3 py-2 border border-gray-200 font-semibold text-gray-600">F</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 text-center">
                <td className="px-4 py-3 border border-gray-200 text-gray-600">{index + 1}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.course}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.branch}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.semester}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.subjectName}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.subjectCode}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900">{row.facultyName}</td>
                <td className="px-4 py-3 border border-gray-200 font-semibold text-gray-700">{row.studentsCount}</td>
                <td className="px-4 py-3 border border-gray-200 text-gray-900 font-medium">{row.feedbackScore}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.O}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.E}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.A}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.B}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.C}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.D}</td>
                <td className="px-3 py-3 border border-gray-200 text-gray-800">{row.F}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm">
        <Bar options={chartOptions} data={chartData} />
      </div>
    </div>
  );
};

export default ResultAnalysisView;
