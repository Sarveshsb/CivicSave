import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Building,
  Users,
  MapPin,
  ShieldCheck,
  BarChart3,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Landing = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useApp();

  const handleLogin = (role, name, department) => {
    setCurrentUser({ role, name, department });
    navigate(`/${role}`);
  };

  const cpgramsSnapshot = [
    { state: 'Himachal Pradesh', received: 8385, resolved: 1816, pending: 6569, rate: 21.7 },
    { state: 'Nagaland', received: 1425, resolved: 122, pending: 1303, rate: 8.6 },
    { state: 'Maharashtra', received: 52626, resolved: 25419, pending: 27207, rate: 48.3 },
    { state: 'Bihar', received: 37420, resolved: 23869, pending: 13551, rate: 63.8 },
    { state: 'Odisha', received: 31478, resolved: 19529, pending: 11949, rate: 62.0 },
    { state: 'Tamil Nadu', received: 25138, resolved: 16956, pending: 8182, rate: 67.4 },
    { state: 'Karnataka', received: 20356, resolved: 13966, pending: 6390, rate: 68.6 },
    { state: 'Jammu & Kashmir', received: 13492, resolved: 7654, pending: 5838, rate: 56.7 },
    { state: 'Haryana', received: 42545, resolved: 31049, pending: 11496, rate: 73.0 },
    { state: 'Delhi (NCT)', received: 36691, resolved: 25026, pending: 11665, rate: 68.2 },
    { state: 'Madhya Pradesh', received: 34856, resolved: 26331, pending: 8525, rate: 75.5 },
    { state: 'Jharkhand', received: 22040, resolved: 17627, pending: 4413, rate: 80.0 },
    { state: 'Punjab', received: 17092, resolved: 12423, pending: 4669, rate: 72.7 },
  ];

  const lowResolutionStates = [...cpgramsSnapshot]
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const formatNumber = (n) => new Intl.NumberFormat('en-IN').format(n);

  return (
    <div className="min-h-screen text-gov-ink-900">
      <div className="gov-tricolor-strip" />

      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-gov-ink-100">
        <div className="gov-container h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gov-ashoka-900 text-white flex items-center justify-center shadow-sm">
              <MapPin size={20} />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight">CivicSave</div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-gov-ink-500">
                Civic Issue Reporter
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-gov-ink-600">
            <ShieldCheck size={16} className="text-gov-green-600" />
            Secure · Transparent · Trackable
          </div>
        </div>
      </header>

      <main className="gov-container py-10 sm:py-14">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gov-ink-200 bg-gov-ink-50 text-xs font-semibold text-gov-ink-700">
              <span className="w-2 h-2 rounded-full bg-gov-saffron-500" />
              <span className="w-2 h-2 rounded-full bg-white border border-gov-ink-200" />
              <span className="w-2 h-2 rounded-full bg-gov-green-500" />
              Digital public service dashboard
            </div>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gov-ink-900">
              Report and monitor civic issues with clarity and accountability
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gov-ink-600 max-w-2xl">
              Citizens can submit issues with location and evidence. Municipal and department teams can assign, track progress,
              and close reports with verifiable outcomes.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="gov-card p-4">
                <div className="text-xs font-semibold text-gov-ink-600 flex items-center gap-2">
                  <BarChart3 size={16} className="text-gov-ashoka-800" />
                  Resolution rate
                </div>
                <div className="mt-2 text-2xl font-extrabold text-gov-ink-900">72%</div>
              </div>
              <div className="gov-card p-4">
                <div className="text-xs font-semibold text-gov-ink-600 flex items-center gap-2">
                  <CheckCircle size={16} className="text-gov-green-600" />
                  Solved
                </div>
                <div className="mt-2 text-2xl font-extrabold text-gov-ink-900">892</div>
              </div>
              <div className="gov-card p-4">
                <div className="text-xs font-semibold text-gov-ink-600 flex items-center gap-2">
                  <Clock size={16} className="text-gov-saffron-700" />
                  Avg. closure
                </div>
                <div className="mt-2 text-2xl font-extrabold text-gov-ink-900">3.5d</div>
              </div>
              <div className="gov-card p-4">
                <div className="text-xs font-semibold text-gov-ink-600 flex items-center gap-2">
                  <MapPin size={16} className="text-gov-ashoka-800" />
                  Live map
                </div>
                <div className="mt-2 text-2xl font-extrabold text-gov-ink-900">Yes</div>
              </div>
            </div>
          </div>

          {/* Portal cards */}
          <div className="lg:col-span-5">
            <div className="gov-card p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-gov-ink-900">Login to your portal</h2>
              <p className="mt-2 text-sm text-gov-ink-600">
                Choose a role to view the relevant dashboard and monitoring tools.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3">
                <button
                  onClick={() => handleLogin('civilian', 'John Citizen')}
                  className="group w-full text-left gov-card p-4 hover:bg-gov-ink-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gov-ashoka-50 border border-gov-ashoka-100 flex items-center justify-center">
                      <User size={18} className="text-gov-ashoka-800" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gov-ink-900">Citizen portal</div>
                      <div className="text-sm text-gov-ink-600">Report issues, track status, upvote, and add comments.</div>
                    </div>
                    <ArrowRight size={18} className="text-gov-ink-400 group-hover:text-gov-ink-700 transition-colors mt-1" />
                  </div>
                </button>

                <button
                  onClick={() => handleLogin('municipal', 'Sarah Manager')}
                  className="group w-full text-left gov-card p-4 hover:bg-gov-ink-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gov-green-50 border border-gov-green-100 flex items-center justify-center">
                      <Building size={18} className="text-gov-green-700" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gov-ink-900">Municipal dashboard</div>
                      <div className="text-sm text-gov-ink-600">Assign issues, view analytics, and monitor state-wise progress.</div>
                    </div>
                    <ArrowRight size={18} className="text-gov-ink-400 group-hover:text-gov-ink-700 transition-colors mt-1" />
                  </div>
                </button>

                <button
                  onClick={() => handleLogin('department', 'Mike Worker', 'Public Works')}
                  className="group w-full text-left gov-card p-4 hover:bg-gov-ink-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gov-saffron-50 border border-gov-saffron-100 flex items-center justify-center">
                      <Users size={18} className="text-gov-saffron-800" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gov-ink-900">Department portal</div>
                      <div className="text-sm text-gov-ink-600">Acknowledge, work, resolve, and upload proof.</div>
                    </div>
                    <ArrowRight size={18} className="text-gov-ink-400 group-hover:text-gov-ink-700 transition-colors mt-1" />
                  </div>
                </button>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleLogin('civilian', 'John Citizen')}
                  className="gov-button-primary w-full sm:w-auto"
                >
                  Continue as Citizen
                </button>
                <button
                  onClick={() => handleLogin('municipal', 'Sarah Manager')}
                  className="gov-button-secondary w-full sm:w-auto"
                >
                  Continue as Municipal
                </button>
              </div>

              <div className="mt-4 text-xs text-gov-ink-500">
                Demo login: role-based access is simulated in-app for UI preview.
              </div>
            </div>
          </div>
        </section>

        {/* Feature strip */}
        <section className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="gov-card p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-gov-ink-900">
              <MapPin size={18} className="text-gov-ashoka-800" />
              Evidence-first reporting
            </div>
            <p className="mt-2 text-sm text-gov-ink-600">Photo, location, and tracking ID for every complaint.</p>
          </div>
          <div className="gov-card p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-gov-ink-900">
              <Clock size={18} className="text-gov-saffron-700" />
              Clear status pipeline
            </div>
            <p className="mt-2 text-sm text-gov-ink-600">Pending → Acknowledged → In Progress → Resolved.</p>
          </div>
          <div className="gov-card p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-gov-ink-900">
              <ShieldCheck size={18} className="text-gov-green-700" />
              Monitoring & analytics
            </div>
            <p className="mt-2 text-sm text-gov-ink-600">Dashboards for workload, trends, and state-wise summary.</p>
          </div>
        </section>

        {/* India snapshot section */}
        <section className="mt-10 sm:mt-14">
          <div className="rounded-2xl border border-gov-ink-100 overflow-hidden bg-gradient-to-br from-gov-saffron-50 via-white to-gov-green-50">
            <div className="gov-tricolor-strip" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gov-ink-200 bg-white/70 text-xs font-semibold text-gov-ink-700">
                    <AlertTriangle size={14} className="text-gov-saffron-800" />
                    Viewable public snapshot
                  </div>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-gov-ink-900">
                    Existing public grievances in India (State-wise)
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-gov-ink-600 max-w-3xl">
                    A quick, view-only snapshot to help everyone understand where resolution rates are low and where support is needed.
                  </p>
                  <p className="mt-2 text-xs text-gov-ink-500">
                    Dataset: CPGRAMS cumulative (Jan–Sep 2025). Displayed here as a demo “public awareness” panel.
                  </p>
                </div>

                <div className="gov-card p-4 sm:p-5 bg-white/80">
                  <div className="text-sm font-bold text-gov-ink-900">States with low resolution rates</div>
                  <ul className="mt-2 space-y-2">
                    {lowResolutionStates.map((s) => (
                      <li key={s.state} className="flex items-center justify-between gap-4 text-sm">
                        <span className="font-semibold text-gov-ink-800">{s.state}</span>
                        <span className="font-extrabold text-red-700">{s.rate.toFixed(1)}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Desktop table */}
              <div className="mt-6 hidden md:block">
                <div className="bg-white/85 rounded-xl border border-gov-ink-100 overflow-hidden">
                  <div className="overflow-auto max-h-[32rem]">
                    <table className="min-w-full text-sm">
                      <thead className="sticky top-0 bg-white border-b border-gov-ink-100">
                        <tr>
                          <th className="text-left font-semibold text-gov-ink-700 px-4 py-3">State / UT</th>
                          <th className="text-right font-semibold text-gov-ink-700 px-4 py-3">Received</th>
                          <th className="text-right font-semibold text-gov-ink-700 px-4 py-3">Resolved</th>
                          <th className="text-right font-semibold text-gov-ink-700 px-4 py-3">Pending</th>
                          <th className="text-right font-semibold text-gov-ink-700 px-4 py-3">Resolution Rate (%)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gov-ink-100">
                        {cpgramsSnapshot.map((row) => (
                          <tr key={row.state} className="hover:bg-gov-ink-50">
                            <td className="px-4 py-3 font-semibold text-gov-ink-900 whitespace-nowrap">{row.state}</td>
                            <td className="px-4 py-3 text-right text-gov-ink-900">{formatNumber(row.received)}</td>
                            <td className="px-4 py-3 text-right text-gov-green-800 font-semibold">{formatNumber(row.resolved)}</td>
                            <td className="px-4 py-3 text-right text-gov-saffron-900 font-semibold">{formatNumber(row.pending)}</td>
                            <td className="px-4 py-3 text-right font-extrabold text-gov-ink-900">{row.rate.toFixed(1)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Mobile cards */}
              <div className="mt-6 grid grid-cols-1 gap-3 md:hidden">
                {cpgramsSnapshot.map((row) => (
                  <div key={row.state} className="gov-card p-4 bg-white/85">
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-extrabold text-gov-ink-900">{row.state}</div>
                      <div className="text-right">
                        <div className="text-[11px] font-semibold text-gov-ink-500">Resolution</div>
                        <div className="text-lg font-extrabold text-gov-ink-900">{row.rate.toFixed(1)}%</div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-lg border border-gov-ink-100 bg-gov-ink-50 p-2">
                        <div className="text-[11px] font-semibold text-gov-ink-600">Received</div>
                        <div className="font-extrabold text-gov-ink-900">{formatNumber(row.received)}</div>
                      </div>
                      <div className="rounded-lg border border-gov-green-100 bg-gov-green-50 p-2">
                        <div className="text-[11px] font-semibold text-gov-green-700">Resolved</div>
                        <div className="font-extrabold text-gov-green-900">{formatNumber(row.resolved)}</div>
                      </div>
                      <div className="rounded-lg border border-gov-saffron-100 bg-gov-saffron-50 p-2">
                        <div className="text-[11px] font-semibold text-gov-saffron-700">Pending</div>
                        <div className="font-extrabold text-gov-saffron-900">{formatNumber(row.pending)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-xs text-gov-ink-500">
                This panel is read-only and meant for public awareness. It does not represent live government data in this demo build.
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gov-ink-100 bg-white">
        <div className="gov-container py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-sm font-semibold text-gov-ink-700">CivicSave</div>
          <div className="text-xs text-gov-ink-500">
            Built for responsive public service monitoring · {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
