import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
            <Header />

            {/* Hero Section */}
            <div
                className="pt-32 pb-20 bg-cover bg-center relative"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
                }}
            >
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-light text-white mb-4">About LoungeLink</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Transforming the student experience at Haramaya University through innovative digital solutions.
                    </p>
                </div>
            </div>

            {/* Our Story */}
            <div className="py-20 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-light text-white mb-6">Our Story</h2>
                            <div className="w-16 h-1 bg-amber-500 mb-6"></div>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                LoungeLink was born from a simple idea: students deserve better spaces to study, collaborate, and relax.
                                Founded in 2023 by a group of Haramaya University students and faculty, we set out to revolutionize
                                how students interact with campus lounges.
                            </p>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                What started as a student project to improve lounge booking systems has grown into a comprehensive
                                platform that enhances every aspect of the lounge experience.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Today, LoungeLink serves thousands of students across campus, with plans to expand to other
                                universities in the region.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Lounge"
                                className="rounded-lg h-48 w-full object-cover"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Study Space"
                                className="rounded-lg h-64 w-full object-cover mt-8"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Collaboration"
                                className="rounded-lg h-64 w-full object-cover"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Food"
                                className="rounded-lg h-48 w-full object-cover mt-8"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission & Vision */}
            <div className="py-20 bg-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-light text-white mb-4">Mission & Vision</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gray-900 p-8 rounded-lg border border-gray-700">
                            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-light text-white mb-4">Our Mission</h3>
                            <p className="text-gray-400 leading-relaxed">
                                To enhance the student experience at Haramaya University by providing innovative, user-friendly
                                digital solutions that optimize lounge usage, streamline services, and foster a vibrant campus community.
                            </p>
                        </div>

                        <div className="bg-gray-900 p-8 rounded-lg border border-gray-700">
                            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-light text-white mb-4">Our Vision</h3>
                            <p className="text-gray-400 leading-relaxed">
                                To become the leading platform for student lounge management across Ethiopian universities,
                                recognized for our commitment to innovation, sustainability, and community building.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="py-20 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-light text-white mb-4">Our Values</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", title: "Community First", desc: "We prioritize the needs and experiences of our student community." },
                            { icon: "M13 10V3L4 14h7v7l9-11h-7z", title: "Innovation", desc: "We continuously seek new ways to enhance the lounge experience." },
                            { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", title: "Quality", desc: "We are committed to delivering exceptional service." },
                            { icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064", title: "Sustainability", desc: "We operate with environmental responsibility." },
                            { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", title: "Inclusivity", desc: "We create welcoming spaces accessible to all students." },
                            { icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", title: "Integrity", desc: "We operate with honesty and transparency." }
                        ].map((value, index) => (
                            <div key={index} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-medium text-white mb-2">{value.title}</h3>
                                <p className="text-gray-400">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default About;
