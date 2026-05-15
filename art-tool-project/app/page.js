export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-900">
          ART Tool – Assessment of Repetitive Tasks
        </h1>

        <p className="text-gray-600 mb-8">
          Interaktywna ankieta online zgodna z formularzem PDF.
        </p>

        <div className="space-y-8">

          <section className="border rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4">
              ETAP 1 – CZĘSTOTLIWOŚĆ I POWTARZANIE
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-2">
                  1.1 Ruchy ramion
                </label>

                <select className="w-full border rounded-lg p-3">
                  <option>Wybierz...</option>
                  <option>Ruchy sporadyczne</option>
                  <option>Ruchy rzadkie</option>
                  <option>Ruchy częste</option>
                  <option>Ruchy bardzo częste</option>
                </select>
              </div>

              <div>
                <label className="block font-medium mb-2">
                  1.2 Powtarzalność
                </label>

                <select className="w-full border rounded-lg p-3">
                  <option>Wybierz...</option>
                  <option>Niska</option>
                  <option>Średnia</option>
                  <option>Wysoka</option>
                </select>
              </div>
            </div>
          </section>

          <section className="border rounded-xl p-6">
            <h2 className="text-2xl font-semibold mb-4">
              ETAP 2 – SIŁA
            </h2>

            <select className="w-full border rounded-lg p-3">
              <option>Wybierz poziom siły...</option>
              <option>Niska</option>
              <option>Średnia</option>
              <option>Wysoka</option>
            </select>
          </section>

          <button className="w-full bg-blue-700 text-white rounded-xl p-4 text-lg font-semibold hover:opacity-90">
            Oblicz wynik ART
          </button>

        </div>
      </div>
    </main>
  );
}
