import React, { useState, useEffect } from 'react';
import { User, Award, Briefcase, FileText, Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useStudentProfile } from '../hooks/useStudentProfile';
import { studentController } from '../controllers/studentController';
import type { Student, Achievement, Project, Certification } from '../interfaces';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Avatar } from '../components/common/Avatar';
import { Modal } from '../components/common/Modal';

type TabType = 'personal' | 'achievements' | 'projects' | 'certifications';

export const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  const { profile, loading, refreshProfile } = useStudentProfile(student?.id);

  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const [editingPersonal, setEditingPersonal] = useState(false);
  const [personalData, setPersonalData] = useState<Partial<Student>>({});
  
  // Modal states
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showCertificationModal, setShowCertificationModal] = useState(false);
  
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null);

  useEffect(() => {
    if (profile) {
      setPersonalData({
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        city: profile.city,
        country: profile.country,
        bio: profile.bio,
        gpa: profile.gpa,
      });
    }
  }, [profile]);

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const handleSavePersonal = async () => {
    try {
      await studentController.updateStudentProfile(student.id, personalData);
      setEditingPersonal(false);
      refreshProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleDeleteAchievement = async (id: string) => {
    try {
      await studentController.removeAchievement(student.id, id);
      refreshProfile();
    } catch (error) {
      console.error('Error deleting achievement:', error);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await studentController.removeProject(student.id, id);
      refreshProfile();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleDeleteCertification = async (id: string) => {
    try {
      await studentController.removeCertification(student.id, id);
      refreshProfile();
    } catch (error) {
      console.error('Error deleting certification:', error);
    }
  };

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode }> = [
    { id: 'personal', label: 'Personal Info', icon: <User size={20} /> },
    { id: 'achievements', label: 'Achievements', icon: <Award size={20} /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase size={20} /> },
    { id: 'certifications', label: 'Certifications', icon: <FileText size={20} /> },
  ];

  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      academic: 'bg-blue-100 text-blue-800',
      sports: 'bg-green-100 text-green-800',
      arts: 'bg-purple-100 text-purple-800',
      leadership: 'bg-orange-100 text-orange-800',
      community: 'bg-pink-100 text-pink-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <Avatar
              src={profile.profileImage}
              size="xl"
              fallbackText={`${profile.firstName[0]}${profile.lastName[0]}`}
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="text-gray-600 mb-2">{profile.email}</p>
              <p className="text-gray-500">{profile.city}, {profile.country}</p>
              <div className="mt-4">
                <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-lg font-semibold">
                  <Award size={20} className="mr-2" />
                  GPA: {profile.gpa} / {profile.maxGPA}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Personal Info Tab */}
          {activeTab === 'personal' && (
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                {!editingPersonal ? (
                  <Button onClick={() => setEditingPersonal(true)}>
                    <Edit2 size={16} className="mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button onClick={handleSavePersonal}>
                      <Save size={16} className="mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" onClick={() => setEditingPersonal(false)}>
                      <X size={16} className="mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              {editingPersonal ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="First Name"
                    value={personalData.firstName || ''}
                    onChange={(e) => setPersonalData({ ...personalData, firstName: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="Last Name"
                    value={personalData.lastName || ''}
                    onChange={(e) => setPersonalData({ ...personalData, lastName: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={personalData.email || ''}
                    onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="Phone"
                    value={personalData.phone || ''}
                    onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="City"
                    value={personalData.city || ''}
                    onChange={(e) => setPersonalData({ ...personalData, city: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="Country"
                    value={personalData.country || ''}
                    onChange={(e) => setPersonalData({ ...personalData, country: e.target.value })}
                    fullWidth
                  />
                  <Input
                    label="GPA"
                    type="number"
                    step="0.01"
                    value={personalData.gpa || ''}
                    onChange={(e) => setPersonalData({ ...personalData, gpa: parseFloat(e.target.value) })}
                    fullWidth
                  />
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea
                      value={personalData.bio || ''}
                      onChange={(e) => setPersonalData({ ...personalData, bio: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600">First Name</p>
                    <p className="font-semibold text-gray-900">{profile.firstName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Last Name</p>
                    <p className="font-semibold text-gray-900">{profile.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">{profile.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold text-gray-900">{profile.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">City</p>
                    <p className="font-semibold text-gray-900">{profile.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Country</p>
                    <p className="font-semibold text-gray-900">{profile.country}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">GPA</p>
                    <p className="font-semibold text-gray-900">{profile.gpa} / {profile.maxGPA}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-600 mb-2">Bio</p>
                    <p className="text-gray-900">{profile.bio || 'No bio added yet.'}</p>
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
                <Button onClick={() => { setEditingAchievement(null); setShowAchievementModal(true); }}>
                  <Plus size={16} className="mr-2" />
                  Add Achievement
                </Button>
              </div>

              {profile.achievements.length === 0 ? (
                <Card>
                  <div className="text-center py-12">
                    <Award size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">No achievements added yet</p>
                    <Button onClick={() => { setEditingAchievement(null); setShowAchievementModal(true); }}>
                      Add Your First Achievement
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.achievements.map((achievement) => (
                    <Card key={achievement.id} hover>
                      <div className="flex items-start justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(achievement.category)}`}>
                          {achievement.category}
                        </span>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              setEditingAchievement(achievement);
                              setShowAchievementModal(true);
                            }}
                            className="text-gray-400 hover:text-primary-600"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteAchievement(achievement.id)}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{achievement.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{achievement.description}</p>
                      <p className="text-xs text-gray-500">{new Date(achievement.date).toLocaleDateString()}</p>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                <Button onClick={() => { setEditingProject(null); setShowProjectModal(true); }}>
                  <Plus size={16} className="mr-2" />
                  Add Project
                </Button>
              </div>

              {profile.projects.length === 0 ? (
                <Card>
                  <div className="text-center py-12">
                    <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">No projects added yet</p>
                    <Button onClick={() => { setEditingProject(null); setShowProjectModal(true); }}>
                      Add Your First Project
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.projects.map((project) => (
                    <Card key={project.id} hover>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1" />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              setEditingProject(project);
                              setShowProjectModal(true);
                            }}
                            className="text-gray-400 hover:text-primary-600"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-gray-500">
                        {new Date(project.startDate).toLocaleDateString()} - {project.endDate ? new Date(project.endDate).toLocaleDateString() : 'Present'}
                      </p>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Certifications Tab */}
          {activeTab === 'certifications' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Certifications</h2>
                <Button onClick={() => { setEditingCertification(null); setShowCertificationModal(true); }}>
                  <Plus size={16} className="mr-2" />
                  Add Certification
                </Button>
              </div>

              {profile.certifications.length === 0 ? (
                <Card>
                  <div className="text-center py-12">
                    <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">No certifications added yet</p>
                    <Button onClick={() => { setEditingCertification(null); setShowCertificationModal(true); }}>
                      Add Your First Certification
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.certifications.map((cert) => (
                    <Card key={cert.id} hover>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1" />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              setEditingCertification(cert);
                              setShowCertificationModal(true);
                            }}
                            className="text-gray-400 hover:text-primary-600"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteCertification(cert.id)}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{cert.issuer}</p>
                      <p className="text-xs text-gray-500 mb-3">{new Date(cert.date).toLocaleDateString()}</p>
                      {cert.url && (
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700 text-sm">
                          View Credential →
                        </a>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Achievement Modal */}
      <AchievementModal
        isOpen={showAchievementModal}
        onClose={() => { setShowAchievementModal(false); setEditingAchievement(null); }}
        studentId={student.id}
        achievement={editingAchievement}
        onSuccess={refreshProfile}
      />

      {/* Project Modal */}
      <ProjectModal
        isOpen={showProjectModal}
        onClose={() => { setShowProjectModal(false); setEditingProject(null); }}
        studentId={student.id}
        project={editingProject}
        onSuccess={refreshProfile}
      />

      {/* Certification Modal */}
      <CertificationModal
        isOpen={showCertificationModal}
        onClose={() => { setShowCertificationModal(false); setEditingCertification(null); }}
        studentId={student.id}
        certification={editingCertification}
        onSuccess={refreshProfile}
      />
    </div>
  );
};

// Achievement Modal Component
const AchievementModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  achievement: Achievement | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, studentId, achievement, onSuccess }) => {
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    date: string;
    category: Achievement['category'];
  }>({
    title: '',
    description: '',
    date: '',
    category: 'academic',
  });

  useEffect(() => {
    if (achievement) {
      setFormData({
        title: achievement.title,
        description: achievement.description,
        date: achievement.date,
        category: achievement.category,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        date: '',
        category: 'academic',
      });
    }
  }, [achievement, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (achievement) {
        await studentController.modifyAchievement(studentId, achievement.id, formData);
      } else {
        await studentController.createAchievement(studentId, formData);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error saving achievement:', error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={achievement ? 'Edit Achievement' : 'Add Achievement'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          fullWidth
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as Achievement['category'] })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="academic">Academic</option>
            <option value="sports">Sports</option>
            <option value="arts">Arts</option>
            <option value="leadership">Leadership</option>
            <option value="community">Community</option>
          </select>
        </div>

        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
          fullWidth
        />

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {achievement ? 'Update' : 'Add'} Achievement
          </Button>
        </div>
      </form>
    </Modal>
  );
};

// Project Modal Component
const ProjectModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  project: Project | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, studentId, project, onSuccess }) => {
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    technologies: string;
    startDate: string;
    endDate: string;
    url: string;
  }>({
    title: '',
    description: '',
    technologies: '',
    startDate: '',
    endDate: '',
    url: '',
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies?.join(', ') || '',
        startDate: project.startDate,
        endDate: project.endDate || '',
        url: project.url || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        technologies: '',
        startDate: '',
        endDate: '',
        url: '',
      });
    }
  }, [project, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const submitData = {
        title: formData.title,
        description: formData.description,
        technologies: formData.technologies.split(',').map(t => t.trim()).filter(t => t),
        startDate: formData.startDate,
        endDate: formData.endDate || undefined,
        url: formData.url || undefined,
      };

      if (project) {
        await studentController.modifyProject(studentId, project.id, submitData);
      } else {
        await studentController.createProject(studentId, submitData);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project ? 'Edit Project' : 'Add Project'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          fullWidth
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <Input
          label="Technologies (comma-separated)"
          value={formData.technologies}
          onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
          fullWidth
        />

        <Input
          label="Start Date"
          type="date"
          value={formData.startDate}
          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          required
          fullWidth
        />

        <Input
          label="End Date (optional)"
          type="date"
          value={formData.endDate}
          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          fullWidth
        />

        <Input
          label="Project URL (optional)"
          type="url"
          value={formData.url}
          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
          fullWidth
        />

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {project ? 'Update' : 'Add'} Project
          </Button>
        </div>
      </form>
    </Modal>
  );
};

// Certification Modal Component
const CertificationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  certification: Certification | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, studentId, certification, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    date: '',
    credentialId: '',
    url: '',
  });

  useEffect(() => {
    if (certification) {
      setFormData({
        title: certification.title,
        issuer: certification.issuer,
        date: certification.date,
        credentialId: certification.credentialId || '',
        url: certification.url || '',
      });
    } else {
      setFormData({
        title: '',
        issuer: '',
        date: '',
        credentialId: '',
        url: '',
      });
    }
  }, [certification, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const submitData = {
        title: formData.title,
        issuer: formData.issuer,
        date: formData.date,
        credentialId: formData.credentialId || undefined,
        url: formData.url || undefined,
      };

      if (certification) {
        await studentController.modifyCertification(studentId, certification.id, submitData);
      } else {
        await studentController.createCertification(studentId, submitData);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error saving certification:', error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={certification ? 'Edit Certification' : 'Add Certification'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          fullWidth
        />

        <Input
          label="Issuer"
          value={formData.issuer}
          onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
          required
          fullWidth
        />

        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
          fullWidth
        />

        <Input
          label="Credential ID (optional)"
          value={formData.credentialId}
          onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
          fullWidth
        />

        <Input
          label="Credential URL (optional)"
          type="url"
          value={formData.url}
          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
          fullWidth
        />

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {certification ? 'Update' : 'Add'} Certification
          </Button>
        </div>
      </form>
    </Modal>
  );
};
