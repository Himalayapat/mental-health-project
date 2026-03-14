import { useState } from 'react';
import { Stethoscope, MapPin, Phone, Star, Search, Clock, Mail } from 'lucide-react';

const doctorsData = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Clinical Psychologist",
    experience: "12+ Years",
    rating: 4.9,
    reviews: 124,
    location: "Mumbai, Maharashtra",
    hospital: "MindCare Wellness Center",
    phone: "+91 98765 43210",
    email: "dr.ananya@mindcare.in",
    availability: "Mon-Sat, 10 AM - 5 PM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    specialty: "Senior Psychiatrist",
    experience: "18+ Years",
    rating: 4.8,
    reviews: 89,
    location: "New Delhi, Delhi",
    hospital: "Apex Lifeline Hospital",
    phone: "+91 91234 56789",
    email: "dr.rajeshk@apexlifeline.com",
    availability: "Tue-Sun, 9 AM - 4 PM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 3,
    name: "Dr. Meera Iyer",
    specialty: "Cognitive Behavioral Therapist",
    experience: "8+ Years",
    rating: 4.9,
    reviews: 210,
    location: "Bangalore, Karnataka",
    hospital: "Serenity Mental Health Clinic",
    phone: "+91 99887 76655",
    email: "contact@serenityclinic.in",
    availability: "Mon-Fri, 11 AM - 7 PM",
    image: "https://images.unsplash.com/photo-1594824432258-f91cb68f868d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  },
  {
    id: 4,
    name: "Dr. Vikram Singh",
    specialty: "Neuropsychiatrist",
    experience: "15+ Years",
    rating: 4.7,
    reviews: 156,
    location: "Pune, Maharashtra",
    hospital: "Healing Minds Foundation",
    phone: "+91 88776 65544",
    email: "dr.vikram@healingminds.org",
    availability: "Mon-Sat, 9 AM - 6 PM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
  }
];

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = doctorsData.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '1rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Find Professional Help
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Connect with verified, top-rated psychiatrists and therapists in India for personalized care and mental health support.
        </p>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto 3rem auto', position: 'relative' }}>
        <Search size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Search by name, specialty, or city..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="doctors-grid">
        {filteredDoctors.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <Stethoscope size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
            <h3>No professionals found matching your search.</h3>
          </div>
        ) : (
          filteredDoctors.map(doctor => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-header">
                <img src={doctor.image} alt={doctor.name} className="doctor-avatar" />
                <div className="doctor-rating">
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  <span>{doctor.rating}</span>
                  <span className="reviews-count">({doctor.reviews})</span>
                </div>
              </div>
              <div className="doctor-body">
                <h2 className="doctor-name">{doctor.name}</h2>
                <div className="doctor-specialty">{doctor.specialty}</div>
                
                <div className="doctor-info-list">
                  <div className="info-item">
                    <MapPin size={16} />
                    <span>{doctor.hospital}, {doctor.location}</span>
                  </div>
                  <div className="info-item">
                    <Clock size={16} />
                    <span>Exp: {doctor.experience} &bull; {doctor.availability}</span>
                  </div>
                  <div className="info-item">
                    <Phone size={16} />
                    <a href={"tel:" + doctor.phone.replace(/\s+/g, '')} style={{ color: 'var(--text-main)', fontWeight: '500' }}>{doctor.phone}</a>
                  </div>
                  <div className="info-item">
                    <Mail size={16} />
                    <a href={"mailto:" + doctor.email} style={{ color: 'var(--primary)' }}>{doctor.email}</a>
                  </div>
                </div>
              </div>
              <div className="doctor-footer">
                <a href={"tel:" + doctor.phone.replace(/\s+/g, '')} className="btn btn-primary" style={{ flex: 1 }}>
                  Book Appointment
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Doctors;
