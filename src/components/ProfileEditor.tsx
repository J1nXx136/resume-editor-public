import type { Profile } from "../types/resume";

type ProfileEditorProps = {
  profile: Profile;
  onChange: (profile: Profile) => void;
};

const fields: Array<{ key: keyof Profile; label: string }> = [
  { key: "name", label: "姓名" },
  { key: "phone", label: "电话" },
  { key: "email", label: "邮箱" },
  { key: "location", label: "所在地" },
  { key: "hometown", label: "籍贯" },
  { key: "homepage", label: "个人主页" },
  { key: "graduationLabel", label: "毕业标签" }
];

export function ProfileEditor({ profile, onChange }: ProfileEditorProps) {
  return (
    <section className="control-group" aria-labelledby="profile-heading">
      <h2 id="profile-heading">基本信息</h2>
      {fields.map(({ key, label }) => (
        <label key={key}>
          {label}
          <input value={profile[key]} onChange={(event) => onChange({ ...profile, [key]: event.target.value })} />
        </label>
      ))}
    </section>
  );
}
