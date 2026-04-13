const KEYS = {
  skills: "skills",
  sessions: "sessions",
};

function getAll(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function saveAll(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

// skills
export function getSkills() {
  return getAll(KEYS.skills);
}

export function addSkill(skill) {
  const skills = getAll(KEYS.skills);
  saveAll(KEYS.skills, [...skills, skill]);
}

export function updateSkill(id, updates) {
  const skills = getAll(KEYS.skills);
  saveAll(
    KEYS.skills,
    skills.map((s) => (s.id === id ? { ...s, ...updates } : s)),
  );
}

export function deleteSkill(id) {
  const skills = getAll(KEYS.skills);
  saveAll(
    KEYS.skills,
    skills.filter((s) => s.id !== id),
  );
}

// sessions
export function getSessions() {
  return getAll(KEYS.sessions);
}

export function addSession(session) {
  const sessions = getAll(KEYS.sessions);
  saveAll(KEYS.sessions, [...sessions, session]);
}

export function updateSession(id, updates) {
  const sessions = getAll(KEYS.sessions);
  saveAll(
    KEYS.sessions,
    sessions.map((s) => (s.id === id ? { ...s, ...updates } : s)),
  );
}

export function deleteSession(id) {
  const sessions = getAll(KEYS.sessions);
  saveAll(
    KEYS.sessions,
    sessions.filter((s) => s.id !== id),
  );
}

// guest mode
export function seedData(skills, sessions) {
  if (!localStorage.getItem(KEYS.skills)) saveAll(KEYS.skills, skills);
  if (!localStorage.getItem(KEYS.sessions)) saveAll(KEYS.sessions, sessions);
}
