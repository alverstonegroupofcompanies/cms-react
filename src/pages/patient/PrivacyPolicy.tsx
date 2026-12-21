import PatientLayout from '../../components/PatientLayout'
import { CLINIC } from '../../config/clinic'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy', 'Alverstone Care')

  return (
    <PatientLayout>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '48px 20px 72px', lineHeight: 1.7, color: '#1e293b' }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: '#0f766e', textTransform: 'uppercase', marginBottom: 8 }}>
          Alverstone Care · {CLINIC.name}
        </p>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
          Privacy Policy
        </h1>
        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 32 }}>
          Effective Date: December 2026 · Applies to the Alverstone Care mobile application (Android &amp; iOS) and the {CLINIC.name} patient web portal.
        </p>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, color: '#0f172a', marginBottom: 8 }}>1. Information We Collect</h2>
          <p>
            To deliver queue-less outpatient appointments and digital health records, {CLINIC.name} collects:
          </p>
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li>Account &amp; identity details: full name, mobile number, email address, and optional profile photo.</li>
            <li>Medical &amp; clinical details: blood group, emergency contact, current medications, consultation notes, prescriptions, lab orders, and diagnostic reports provided by your treating doctors or uploaded by you.</li>
            <li>Appointment &amp; queue activity: booked slots, live queue check-ins, and digital token records.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, color: '#0f172a', marginBottom: 8 }}>2. How We Use Your Information</h2>
          <p>
            Your information is used strictly to schedule and manage hospital appointments, provide real-time token queue updates, display verified prescriptions and diagnostic reports, and send appointment or medicine reminders you choose to enable. We never sell or rent patient health data to third parties or advertisers.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, color: '#0f172a', marginBottom: 8 }}>3. Device Permissions</h2>
          <ul style={{ paddingLeft: 20 }}>
            <li><strong>Camera &amp; Photo Library:</strong> Used only when you choose to photograph or attach an outside lab report, or save your digital appointment token as an image.</li>
            <li><strong>Biometrics (Face ID / Fingerprint):</strong> Optional local device lock to protect your medical records; biometric data never leaves your device.</li>
            <li><strong>Notifications:</strong> Used for live queue turn alerts and optional medicine reminders.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, color: '#0f172a', marginBottom: 8 }}>4. Data Security &amp; Retention</h2>
          <p>
            All communication between Alverstone Care and our hospital servers is encrypted in transit over HTTPS/TLS. Authentication tokens are stored in encrypted hardware-backed device storage (Keychain on iOS / Keystore on Android), and inactive sessions lock or sign out automatically. Medical records are retained in accordance with applicable healthcare regulations.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 600, color: '#0f172a', marginBottom: 8 }}>5. Your Rights &amp; Account Deletion</h2>
          <p>
            You may review or update your personal details anytime inside the Alverstone Care app. To request correction or deletion of your patient portal account, contact our hospital desk at{' '}
            <a href={`mailto:${CLINIC.email}`} style={{ color: '#0f766e', fontWeight: 600 }}>
              {CLINIC.email}
            </a>{' '}
            or visit {CLINIC.name}, {CLINIC.address}.
          </p>
        </section>
      </div>
    </PatientLayout>
  )
}
