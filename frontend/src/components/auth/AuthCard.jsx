import Card from '../ui/Card.jsx';

export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-14 sm:py-20">
      <Card className="p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-sm text-stone-600">{subtitle}</p>
          )}
        </div>
        {children}
      </Card>
    </div>
  );
}
