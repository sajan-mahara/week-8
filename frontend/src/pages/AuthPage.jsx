import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Layers3 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    try { await (isSignup ? signup(form) : login({ email: form.email, password: form.password })); navigate("/", { replace: true }); }
    catch (err) { setError(err.response?.data?.message || "We could not complete that request."); }
    finally { setBusy(false); }
  };
  return <main className="auth-shell"><section className="auth-art"><div className="brand brand-light"><span className="brand-mark"><Layers3 size={21}/></span>taskflow</div><div className="art-copy"><span className="section-kicker">A CLEARER WAY TO WORK</span><h1>Make space for<br/><em>what matters.</em></h1><p>Bring your plans, priorities and daily wins into one calm workspace.</p><div className="art-points"><span><CheckCircle2/> One place for every task</span><span><CheckCircle2/> Progress you can actually see</span></div></div><div className="art-footer">PLAN WITH PURPOSE · MOVE WITH CLARITY</div></section>
  <section className="auth-panel"><div className="auth-mobile-brand"><span className="brand-mark"><Layers3 size={20}/></span>taskflow</div><div className="auth-form-wrap"><span className="section-kicker">{isSignup ? "GET STARTED" : "GOOD TO SEE YOU"}</span><h2>{isSignup ? "Create your account" : "Welcome back"}</h2><p className="muted">{isSignup ? "A more focused day starts here." : "Sign in and pick up where you left off."}</p>
  {error && <div className="notice error">{error}</div>}<form onSubmit={submit}>{isSignup && <label>Your name<input name="name" value={form.name} onChange={change} required minLength="2" placeholder="Your full name"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label><button className="primary-button wide" disabled={busy}>{busy ? "Please wait…" : isSignup ? "Create account" : "Sign in"} <ArrowRight size={17}/></button></form><p className="auth-switch">{isSignup ? "Already have an account?" : "New to TaskFlow?"} <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create an account"}</Link></p></div><div className="auth-footnote">TASKFLOW · PERSONAL TASK MANAGER</div></section></main>;
}
