import Nafigation from "./navigation"
import { Link } from "react-router-dom";
export default function Test() {
    return (
        <>
            <Nafigation />
            <div style={{
                minHeight: 'calc(100vh - 80px)',
                padding: '3rem 2rem',
                maxWidth: '1400px',
                margin: '0 auto',
                background: 'linear-gradient(135deg, var(--pure-black, #000000) 0%, var(--darker-charcoal, #0a0a0a) 100%)',
                fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                // Tablet
                '@media (max-width: 1024px)': {
                    padding: '2rem 1.5rem'
                },
                // Mobile
                '@media (max-width: 768px)': {
                    padding: '1.5rem 1rem'
                },
                // Small Mobile
                '@media (max-width: 480px)': {
                    padding: '1rem 0.8rem'
                },
                // Landscape Mobile
                '@media (max-height: 600px) and (orientation: landscape)': {
                    padding: '1rem'
                }
            }}>
                <h1 style={{
                    fontSize: '3rem',
                    background: 'linear-gradient(135deg, #ffffff 0%, #FFD700 50%, #20B2AA 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    marginBottom: '1.5rem',
                    textTransform: 'uppercase',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textAlign: 'center',
                    // Tablet
                    '@media (max-width: 1024px)': {
                        fontSize: '2.5rem'
                    },
                    // Mobile
                    '@media (max-width: 768px)': {
                        fontSize: '2rem',
                        marginBottom: '1rem'
                    },
                    // Small Mobile
                    '@media (max-width: 480px)': {
                        fontSize: '1.8rem'
                    },
                    // Landscape Mobile
                    '@media (max-height: 600px) and (orientation: landscape)': {
                        fontSize: '1.8rem',
                        marginBottom: '0.8rem'
                    }
                }}>
                    Test Users
                </h1>
                
                <p style={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: '1.2rem',
                    marginBottom: '3rem',
                    textAlign: 'center',
                    maxWidth: '800px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: '1.7',
                    // Mobile
                    '@media (max-width: 768px)': {
                        fontSize: '1rem',
                        marginBottom: '2rem',
                        padding: '0 1rem'
                    },
                    // Landscape Mobile
                    '@media (max-height: 600px) and (orientation: landscape)': {
                        fontSize: '0.9rem',
                        marginBottom: '1.5rem'
                    }
                }}>
                    Use these test credentials to explore the system. Each role has different permissions and access levels.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '2rem',
                    marginTop: '2rem',
                    // Tablet
                    '@media (max-width: 1024px)': {
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '1.5rem'
                    },
                    // Mobile
                    '@media (max-width: 768px)': {
                        gridTemplateColumns: '1fr',
                        gap: '1.5rem'
                    },
                    // Landscape Mobile
                    '@media (max-height: 600px) and (orientation: landscape)': {
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '1rem'
                    }
                }}>
                    {/* Admin Card */}
                    <div style={{
                        background: 'rgba(5, 5, 5, 0.75)',
                        backdropFilter: 'blur(25px) saturate(200%)',
                        WebkitBackdropFilter: 'blur(25px) saturate(200%)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '20px',
                        padding: '2.5rem',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        transformStyle: 'preserve-3d',
                        position: 'relative',
                        overflow: 'hidden',
                        // Tablet
                        '@media (max-width: 1024px)': {
                            padding: '2rem'
                        },
                        // Mobile
                        '@media (max-width: 768px)': {
                            padding: '1.5rem'
                        },
                        // Small Mobile
                        '@media (max-width: 480px)': {
                            padding: '1.2rem'
                        },
                        // Landscape Mobile
                        '@media (max-height: 600px) and (orientation: landscape)': {
                            padding: '1rem'
                        }
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-15px) rotateX(8deg) scale(1.03)';
                        e.currentTarget.style.boxShadow = 
                            '0 25px 50px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 215, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) rotateX(0) scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.3), transparent)',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            width: '80px',
                            height: '80px',
                            background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, transparent 70%)',
                            borderBottomLeftRadius: '50%',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <h3 style={{
                            fontSize: '1.5rem',
                            color: '#FFD700',
                            marginBottom: '1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '1.3rem',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '0.5rem'
                            },
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                fontSize: '1.2rem'
                            }
                        }}>
                            <span style={{
                                display: 'inline-block',
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#FFD700',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #FFD700'
                            }}></span>
                            Administrator Account
                        </h3>
                        
                        <div style={{ marginTop: '2rem' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(255, 215, 0, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(255, 215, 0, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Name:</span>
                                <span style={{ color: '#FFFFFF', fontWeight: '600' }}>admin</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(255, 215, 0, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(255, 215, 0, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>ID:</span>
                                <span style={{ color: '#FFD700', fontWeight: '600', letterSpacing: '0.1em' }}>2002</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(255, 215, 0, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '2rem',
                                border: '1px solid rgba(255, 215, 0, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Role:</span>
                                <span style={{
                                    background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 215, 0, 0.1) 100%)',
                                    color: '#FFD700',
                                    padding: '0.5rem 1.2rem',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    border: '1px solid rgba(255, 215, 0, 0.3)',
                                    // Small Mobile - full width
                                    '@media (max-width: 480px)': {
                                        width: '100%',
                                        textAlign: 'center'
                                    }
                                }}>
                                    Admin
                                </span>
                            </div>
                        </div>
                        
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.95rem',
                            lineHeight: '1.6',
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            paddingTop: '1.5rem',
                            marginTop: '1.5rem',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '0.9rem',
                                paddingTop: '1rem',
                                marginTop: '1rem'
                            }
                        }}>
                            Full system access. Can manage users, view all statistics, and control system settings.
                        </p>
                    </div>

                    {/* Teacher Card */}
                    <div style={{
                        background: 'rgba(5, 5, 5, 0.75)',
                        backdropFilter: 'blur(25px) saturate(200%)',
                        WebkitBackdropFilter: 'blur(25px) saturate(200%)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '20px',
                        padding: '2.5rem',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        transformStyle: 'preserve-3d',
                        position: 'relative',
                        overflow: 'hidden',
                        // Tablet
                        '@media (max-width: 1024px)': {
                            padding: '2rem'
                        },
                        // Mobile
                        '@media (max-width: 768px)': {
                            padding: '1.5rem'
                        },
                        // Small Mobile
                        '@media (max-width: 480px)': {
                            padding: '1.2rem'
                        },
                        // Landscape Mobile
                        '@media (max-height: 600px) and (orientation: landscape)': {
                            padding: '1rem'
                        }
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-15px) rotateX(8deg) scale(1.03)';
                        e.currentTarget.style.boxShadow = 
                            '0 25px 50px rgba(0, 0, 0, 0.7), 0 0 40px rgba(65, 105, 225, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) rotateX(0) scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, rgba(65, 105, 225, 0.3), transparent)',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            width: '80px',
                            height: '80px',
                            background: 'linear-gradient(135deg, rgba(65, 105, 225, 0.1) 0%, transparent 70%)',
                            borderBottomLeftRadius: '50%',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <h3 style={{
                            fontSize: '1.5rem',
                            color: '#4169E1',
                            marginBottom: '1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '1.3rem',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '0.5rem'
                            },
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                fontSize: '1.2rem'
                            }
                        }}>
                            <span style={{
                                display: 'inline-block',
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#4169E1',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #4169E1'
                            }}></span>
                            Teacher Account
                        </h3>
                        
                        <div style={{ marginTop: '2rem' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(65, 105, 225, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(65, 105, 225, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Name:</span>
                                <span style={{ color: '#FFFFFF', fontWeight: '600' }}>teacher</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(65, 105, 225, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(65, 105, 225, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>ID:</span>
                                <span style={{ color: '#4169E1', fontWeight: '600', letterSpacing: '0.1em' }}>2003</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(65, 105, 225, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '2rem',
                                border: '1px solid rgba(65, 105, 225, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Role:</span>
                                <span style={{
                                    background: 'linear-gradient(135deg, rgba(65, 105, 225, 0.2) 0%, rgba(65, 105, 225, 0.1) 100%)',
                                    color: '#4169E1',
                                    padding: '0.5rem 1.2rem',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    border: '1px solid rgba(65, 105, 225, 0.3)',
                                    // Small Mobile - full width
                                    '@media (max-width: 480px)': {
                                        width: '100%',
                                        textAlign: 'center'
                                    }
                                }}>
                                    Teacher
                                </span>
                            </div>
                        </div>
                        
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.95rem',
                            lineHeight: '1.6',
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            paddingTop: '1.5rem',
                            marginTop: '1.5rem',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '0.9rem',
                                paddingTop: '1rem',
                                marginTop: '1rem'
                            }
                        }}>
                            Can manage classes, view student information, and submit grades. Cannot modify system settings.
                        </p>
                    </div>

                    {/* Student Card */}
                    <div style={{
                        background: 'rgba(5, 5, 5, 0.75)',
                        backdropFilter: 'blur(25px) saturate(200%)',
                        WebkitBackdropFilter: 'blur(25px) saturate(200%)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '20px',
                        padding: '2.5rem',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        transformStyle: 'preserve-3d',
                        position: 'relative',
                        overflow: 'hidden',
                        // Tablet
                        '@media (max-width: 1024px)': {
                            padding: '2rem'
                        },
                        // Mobile
                        '@media (max-width: 768px)': {
                            padding: '1.5rem'
                        },
                        // Small Mobile
                        '@media (max-width: 480px)': {
                            padding: '1.2rem'
                        },
                        // Landscape Mobile
                        '@media (max-height: 600px) and (orientation: landscape)': {
                            padding: '1rem'
                        }
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-15px) rotateX(8deg) scale(1.03)';
                        e.currentTarget.style.boxShadow = 
                            '0 25px 50px rgba(0, 0, 0, 0.7), 0 0 40px rgba(32, 178, 170, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) rotateX(0) scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, rgba(32, 178, 170, 0.3), transparent)',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            width: '80px',
                            height: '80px',
                            background: 'linear-gradient(135deg, rgba(32, 178, 170, 0.1) 0%, transparent 70%)',
                            borderBottomLeftRadius: '50%',
                            // Mobile - hide decorative elements
                            '@media (max-width: 768px)': {
                                display: 'none'
                            }
                        }} />
                        
                        <h3 style={{
                            fontSize: '1.5rem',
                            color: '#20B2AA',
                            marginBottom: '1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '1.3rem',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '0.5rem'
                            },
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                fontSize: '1.2rem'
                            }
                        }}>
                            <span style={{
                                display: 'inline-block',
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#20B2AA',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #20B2AA'
                            }}></span>
                            Student Account
                        </h3>
                        
                        <div style={{ marginTop: '2rem' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(32, 178, 170, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(32, 178, 170, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Name:</span>
                                <span style={{ color: '#FFFFFF', fontWeight: '600' }}>student</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(32, 178, 170, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(32, 178, 170, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>ID:</span>
                                <span style={{ color: '#20B2AA', fontWeight: '600', letterSpacing: '0.1em' }}>2004</span>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(32, 178, 170, 0.05)',
                                borderRadius: '12px',
                                marginBottom: '2rem',
                                border: '1px solid rgba(32, 178, 170, 0.1)',
                                // Small Mobile - stack vertically
                                '@media (max-width: 480px)': {
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    padding: '1rem'
                                }
                            }}>
                                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Role:</span>
                                <span style={{
                                    background: 'linear-gradient(135deg, rgba(32, 178, 170, 0.2) 0%, rgba(32, 178, 170, 0.1) 100%)',
                                    color: '#20B2AA',
                                    padding: '0.5rem 1.2rem',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    border: '1px solid rgba(32, 178, 170, 0.3)',
                                    // Small Mobile - full width
                                    '@media (max-width: 480px)': {
                                        width: '100%',
                                        textAlign: 'center'
                                    }
                                }}>
                                    Student
                                </span>
                            </div>
                        </div>
                        
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.95rem',
                            lineHeight: '1.6',
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            paddingTop: '1.5rem',
                            marginTop: '1.5rem',
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '0.9rem',
                                paddingTop: '1rem',
                                marginTop: '1rem'
                            }
                        }}>
                            Can view personal information, grades, and class schedules. Limited access to system features.
                        </p>
                    </div>
                </div>

                <div style={{
                    marginTop: '4rem',
                    padding: '2.5rem',
                    background: 'rgba(5, 5, 5, 0.75)',
                    backdropFilter: 'blur(25px) saturate(200%)',
                    WebkitBackdropFilter: 'blur(25px) saturate(200%)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px',
                    // Mobile
                    '@media (max-width: 768px)': {
                        padding: '2rem 1.5rem',
                        marginTop: '3rem'
                    },
                    // Small Mobile
                    '@media (max-width: 480px)': {
                        padding: '1.5rem 1.2rem',
                        marginTop: '2rem'
                    }
                }}>
                    <h3 style={{
                        color: '#FFFFFF',
                        fontSize: '1.8rem',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        // Mobile
                        '@media (max-width: 768px)': {
                            fontSize: '1.5rem',
                            flexDirection: 'column',
                            alignItems: 'flex-start',
                            gap: '0.5rem'
                        },
                        // Small Mobile
                        '@media (max-width: 480px)': {
                            fontSize: '1.3rem'
                        }
                    }}>
                        <span style={{
                            display: 'inline-block',
                            width: '10px',
                            height: '10px',
                            backgroundColor: '#4169E1',
                            borderRadius: '50%',
                            animation: 'pulse 2s infinite'
                        }}></span>
                        How to Use Test Accounts
                    </h3>
                    
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1.5rem',
                        marginTop: '2rem',
                        // Mobile
                        '@media (max-width: 768px)': {
                            gridTemplateColumns: '1fr',
                            gap: '1rem',
                            marginTop: '1.5rem'
                        }
                    }}>
                        <div style={{
                            padding: '1.5rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                padding: '1.2rem'
                            }
                        }}>
                            <h4 style={{ 
                                color: '#FFD700', 
                                marginBottom: '0.8rem', 
                                fontSize: '1.1rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '1rem'
                                }
                            }}>Step 1</h4>
                            <p style={{ 
                                color: 'rgba(255, 255, 255, 0.7)', 
                                fontSize: '0.95rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '0.9rem'
                                }
                            }}>
                                Go to the <Link to='/login'> Login</Link> page from the homepage or navigation
                            </p>
                        </div>
                        
                        <div style={{
                            padding: '1.5rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                padding: '1.2rem'
                            }
                        }}>
                            <h4 style={{ 
                                color: '#4169E1', 
                                marginBottom: '0.8rem', 
                                fontSize: '1.1rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '1rem'
                                }
                            }}>Step 2</h4>
                            <p style={{ 
                                color: 'rgba(255, 255, 255, 0.7)', 
                                fontSize: '0.95rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '0.9rem'
                                }
                            }}>
                                Enter any of the test credentials (Name and ID) shown above
                            </p>
                        </div>
                        
                        <div style={{
                            padding: '1.5rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            // Small Mobile
                            '@media (max-width: 480px)': {
                                padding: '1.2rem'
                            }
                        }}>
                            <h4 style={{ 
                                color: '#20B2AA', 
                                marginBottom: '0.8rem', 
                                fontSize: '1.1rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '1rem'
                                }
                            }}>Step 3</h4>
                            <p style={{ 
                                color: 'rgba(255, 255, 255, 0.7)', 
                                fontSize: '0.95rem',
                                // Small Mobile
                                '@media (max-width: 480px)': {
                                    fontSize: '0.9rem'
                                }
                            }}>
                                Explore the system with the permissions of the selected role
                            </p>
                        </div>
                    </div>
                    
                    <div style={{
                        marginTop: '2.5rem',
                        padding: '1.5rem',
                        background: 'linear-gradient(135deg, rgba(65, 105, 225, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
                        borderRadius: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        // Mobile
                        '@media (max-width: 768px)': {
                            marginTop: '1.5rem',
                            padding: '1.2rem'
                        }
                    }}>
                        <p style={{ 
                            color: 'rgba(255, 255, 255, 0.8)', 
                            fontSize: '1rem',
                            textAlign: 'center',
                            margin: 0,
                            // Mobile
                            '@media (max-width: 768px)': {
                                fontSize: '0.9rem'
                            }
                        }}>
                            <strong>Note:</strong> These are test accounts. For production use, create your own accounts from the Dashboard.
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
                
                /* Mobile hover reduction */
                @media (max-width: 768px) {
                    div[style*="background: rgba(5, 5, 5, 0.75)"]:hover {
                        transform: translateY(-5px) !important;
                        scale: 1.01 !important;
                    }
                }
                
                /* Print styles */
                @media print {
                    div[style*="background: linear-gradient(135deg"] {
                        background: white !important;
                        color: black !important;
                    }
                    
                    h1[style*="background: linear-gradient(135deg"] {
                        background: none !important;
                        color: black !important;
                        -webkit-text-fill-color: black !important;
                    }
                    
                    div[style*="background: rgba(5, 5, 5, 0.75)"] {
                        background: white !important;
                        border: 1px solid #ddd !important;
                        box-shadow: none !important;
                    }
                    
                    div[style*="background: rgba(5, 5, 5, 0.75)"]:hover {
                        transform: none !important;
                        box-shadow: none !important;
                    }
                }
            `}</style>
        </>
    )
}