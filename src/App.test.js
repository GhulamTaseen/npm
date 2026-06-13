import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});


489352qtdjbvjkasdpt9qrgjaept49pawFjeap9q349fea95q49f43p9q5fpq3494aGq3p9

