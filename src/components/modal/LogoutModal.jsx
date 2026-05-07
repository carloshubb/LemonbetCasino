import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, History, Lock, LogOut, ChevronLeft, Pencil, Eye, EyeOff, RefreshCw } from "lucide-react";
import { PATHS } from "../../features/navigation/paths";
import { useUser } from "./../../features/user/useUser";

const LogoutModal = () => {
  const navigate = useNavigate();
  const [activeMenuItem, setActiveMenuItem] = useState("INFORMACIÓN DEL USUARIO");
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isUsernameFocused, setIsUsernameFocused] = useState(false);
  const [isNombreFocused, setIsNombreFocused] = useState(false);
  const [isApellidoFocused, setIsApellidoFocused] = useState(false);
  const [isCorreoFocused, setIsCorreoFocused] = useState(false);
  const [isTelefonoFocused, setIsTelefonoFocused] = useState(false);
  const [username, setUsername] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  
  // Password states
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const { user, logOut, changePassword, isChangePasswordLoading } = useUser();
 
  const nombreInputRef = useRef(null);
  const apellidoInputRef = useRef(null);
  const correoInputRef = useRef(null);
  const telefonoInputRef = useRef(null);
  
  const menuItems = [
    { id: "INFORMACIÓN DEL USUARIO", icon: <User size={18} />, label: "INFORMACIÓN DEL USUARIO" },
    { id: "CAMBIAR CONTRASEÑA", icon: <Lock size={18} />, label: "CAMBIAR CONTRASEÑA" },
    { id: "CERRAR SESIÓN", icon: <LogOut size={18} />, label: "CERRAR SESIÓN" },
  ];
  
  useEffect(() => {
    setUsername(user?.username);
  }, [user]);

  const generateSecurePassword = () => {
    const length = 16;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setNewPassword(password);
    setRepeatPassword(password);
    setShowNewPassword(true);
    setShowRepeatPassword(true);
  };

  const handleLogout = () => {
    setShowLogoutDialog(false);
    logOut();
    // logOut already handles navigation to home
  };

  const handleChangePassword = () => {
    // Check if user is logged in
    if (!user) {
      console.error("User must be logged in to change password");
      return;
    }

    // Validation
    const trimmedOldPassword = oldPassword?.trim() || "";
    const trimmedNewPassword = newPassword?.trim() || "";
    const trimmedRepeatPassword = repeatPassword?.trim() || "";

    if (!trimmedOldPassword) {
      console.error("Old password is required");
      return;
    }
    if (!trimmedNewPassword) {
      console.error("New password is required");
      return;
    }
    if (trimmedNewPassword !== trimmedRepeatPassword) {
      console.error("Passwords do not match");
      return;
    }

    // Password validation: 5-18 characters, alphanumeric and some special chars
    const passwordRegex = /^[a-zA-Z0-9_.!?]{5,18}$/;
    if (!passwordRegex.test(trimmedNewPassword)) {
      console.error("Password must be 5-18 characters and contain only letters, numbers, and ._!?");
      return;
    }

    // Call changePassword with success callback
    changePassword(trimmedOldPassword, trimmedNewPassword, () => {
      // On success, reset form
      setOldPassword("");
      setNewPassword("");
      setRepeatPassword("");
      setShowOldPassword(false);
      setShowNewPassword(false);
      setShowRepeatPassword(false);
    });
  };

  const formatBalance = (value) => {
    if (value == null) return "0,00";
  
    const num = Number(value);
    if (isNaN(num)) return "0,00";
    
    return new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(num));
  };

  return (
    <div className="mt-12 bg-[#15171e] flex justify-center p-4">
      {/* Main Container */}
      <div className="w-full bg-[#1B1C25] rounded-[32px] border border-white/5 flex flex-col md:flex-row overflow-hidden shadow-2xl animate-slide-up md:animate-none">
        {/* Left Sidebar */}
        <div className="w-full md:w-[350px] p-8 border-r border-white/5">
          <div className="flex items-center gap-3 mb-10 cursor-pointer group">
            <button
              onClick={() => navigate(PATHS.home)}
              className="bg-[#7bff00] p-2 rounded-full text-black hover:scale-110 transition-transform"
            >
              <ChevronLeft size={18} strokeWidth={3} />
            </button>
            <h2 className="text-white text-xl sm:text-2xl font-black tracking-tight">
              Área Personal
            </h2>
          </div>

          <nav className="space-y-3">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  if (item.id === "CERRAR SESIÓN") {
                    setShowLogoutDialog(true);
                  } else {
                    setActiveMenuItem(item.id);
                  }
                }}
                className={`w-full flex items-center gap-4 px-6 py-3 rounded-2xl hover:bg-[#7bff00]/10 border border-white/5 font-bold text-sm transition-all duration-300 ${
                  activeMenuItem === item.id
                    ? "bg-[#7bff00] text-black shadow-[0_0_20px_rgba(123,255,0,0.4)]"
                    : "bg-[#13151b] text-white hover:bg-[#7bff00]/10 border border-white/5"
                }`}
              >
                <span
                  className={activeMenuItem === item.id ? "text-black" : "text-white"}
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 px-2 sm:p-6 md:p-10">
          {activeMenuItem === "INFORMACIÓN DEL USUARIO" && (
            <>
              <div className="mb-5">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-2">Información del usuario</h3>
                <p className="text-gray-600 text-xs md:text-sm">
                  Aquí puedes ver tus datos personales, así como conocer tu saldo
                </p>
              </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-[600px]">
            {/* Username Field - Read Only */}
            <div className="space-y-2">
              <div 
                tabIndex={0}
                onFocus={() => setIsUsernameFocused(true)}
                onBlur={(e) => {
                  // Don't blur if clicking on the input
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    // Keep open if username has a value, close if empty
                    if (!username || username.trim() === '') {
                      setIsUsernameFocused(false);
                    }
                  }
                }}
                onClick={() => setIsUsernameFocused(true)}
                className={`w-full min-h-[60px] bg-[#13151b] border rounded-2xl flex flex-col justify-center transition-all outline-none cursor-pointer ${
                  'px-4 py-2'
                  
                }`}
              >
                <span className={`text-gray-600 ${isUsernameFocused ? 'text-xs font-bold' : ''}`}>Username:</span>
                {(isUsernameFocused || (username && username.trim() !== '')) && (
                  <span className="text-white font-medium">{username || 'Pruebacronos'}</span>
                )}
              </div>
            </div>

            {/* Balance Field - Read Only */}
            <div className="space-y-2">
              <div className="flex h-15 flex-col justify-center w-full bg-[#13151b] border border-white/10 rounded-2xl px-4 py-2 font-bold">
                <span className="text-gray-600 text-xs font-bold">Saldo:</span>
                <div>
                  <span className="text-[#7bff00]">{formatBalance(user?.balance)}</span>
                  <span className="text-white ml-2">ARS</span>
                </div>
                
              </div>
            </div>

            {/* Nombre Field - Editable */}
            <div className="space-y-2">
              <div 
                tabIndex={0}
                onFocus={() => setIsNombreFocused(true)}
                onBlur={(e) => {
                  // Don't blur if clicking on the input
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    // Keep open if nombre has a value, close if empty
                    if (!nombre || nombre.trim() === '') {
                      setIsNombreFocused(false);
                    }
                  }
                }}
                onClick={() => {
                  setIsNombreFocused(true);
                  setTimeout(() => nombreInputRef.current?.focus(), 0);
                }}
                className={`w-full h-15 bg-[#13151b] border rounded-2xl flex flex-col transition-all outline-none cursor-pointer relative ${
                  isNombreFocused ? 'px-4 py-[10px]' : 'px-6 py-[18px]'
                } `}
              >
                <span className={`text-gray-600 ${isNombreFocused ? 'text-xs font-bold' : ''}`}>Nombre</span>
                {isNombreFocused && (
                  <input 
                    ref={nombreInputRef}
                    type="text" 
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full bg-transparent text-white font-medium outline-none placeholder-gray-700 mt-1"
                    onBlur={(e) => {
                      // Only blur the container if clicking outside
                      if (!e.currentTarget.parentElement.contains(e.relatedTarget)) {
                        // Keep open if nombre has a value, close if empty
                        if (!nombre || nombre.trim() === '') {
                          setIsNombreFocused(false);
                        }
                      }
                    }}
                  />
                )}
                <Pencil
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>

            {/* Apellido Field - Editable */}
            <div className="space-y-2">
              <div 
                tabIndex={0}
                onFocus={() => setIsApellidoFocused(true)}
                onBlur={(e) => {
                  // Don't blur if clicking on the input
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    // Keep open if apellido has a value, close if empty
                    if (!apellido || apellido.trim() === '') {
                      setIsApellidoFocused(false);
                    }
                  }
                }}
                onClick={() => {
                  setIsApellidoFocused(true);
                  setTimeout(() => apellidoInputRef.current?.focus(), 0);
                }}
                className={`w-full h-15 bg-[#13151b] border rounded-2xl flex flex-col transition-all outline-none cursor-pointer relative ${
                  isApellidoFocused ? 'px-4 py-[10px]' : 'px-6 py-[18px]'
                } `}
              >
                <span className={`text-gray-600 ${isApellidoFocused ? 'text-xs font-bold' : ''}`}>Apellido</span>
                {isApellidoFocused && (
                  <input 
                    ref={apellidoInputRef}
                    type="text" 
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                    className="w-full bg-transparent text-white font-medium outline-none placeholder-gray-700 mt-1"
                    onBlur={(e) => {
                      // Only blur the container if clicking outside
                      if (!e.currentTarget.parentElement.contains(e.relatedTarget)) {
                        // Keep open if apellido has a value, close if empty
                        if (!apellido || apellido.trim() === '') {
                          setIsApellidoFocused(false);
                        }
                      }
                    }}
                  />
                )}
                <Pencil
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-400 cursor-pointer transition-colors"
                />

              </div>
            </div>

            {/* Correo electrónico Field - Editable with Error */}
            <div className="space-y-2">
              <div 
                tabIndex={0}
                onFocus={() => setIsCorreoFocused(true)}
                onBlur={(e) => {
                  // Don't blur if clicking on the input
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    // Keep open if correo has a value, close if empty
                    if (!correo || correo.trim() === '') {
                      setIsCorreoFocused(false);
                    }
                  }
                }}
                onClick={() => {
                  setIsCorreoFocused(true);
                  setTimeout(() => correoInputRef.current?.focus(), 0);
                }}
                className={`w-full h-15 bg-[#13151b] border rounded-2xl flex flex-col transition-all outline-none cursor-pointer relative ${
                  isCorreoFocused ? 'px-4 py-[10px]' : 'px-6 py-[18px]'
                } `}
              >
                <span className={`text-gray-600 ${isCorreoFocused ? 'text-xs font-bold' : ''}`}>Correo electrónico</span>
                {isCorreoFocused && (
                  <input 
                    ref={correoInputRef}
                    type="email" 
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    className="w-full bg-transparent text-white font-medium outline-none placeholder-gray-700 mt-1"
                    onBlur={(e) => {
                      // Only blur the container if clicking outside
                      if (!e.currentTarget.parentElement.contains(e.relatedTarget)) {
                        // Keep open if correo has a value, close if empty
                        if (!correo || correo.trim() === '') {
                          setIsCorreoFocused(false);
                        }
                      }
                    }}
                  />
                )}
                <Pencil
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>

            {/* Teléfono Field - Editable */}
            <div className="space-y-2">
              <div 
                tabIndex={0}
                onFocus={() => setIsTelefonoFocused(true)}
                onBlur={(e) => {
                  // Don't blur if clicking on the input
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    // Keep open if telefono has a value, close if empty
                    if (!telefono || telefono.trim() === '') {
                      setIsTelefonoFocused(false);
                    }
                  }
                }}
                onClick={() => {
                  setIsTelefonoFocused(true);
                  setTimeout(() => telefonoInputRef.current?.focus(), 0);
                }}
                className={`w-full h-15 bg-[#13151b] border rounded-2xl flex flex-col transition-all outline-none cursor-pointer relative ${
                  isTelefonoFocused ? 'px-4 py-[10px]' : 'px-6 py-[18px]'
                } `}
              >
                <span className={`text-gray-600 ${isTelefonoFocused ? 'text-xs font-bold' : ''}`}>Teléfono</span>
                {isTelefonoFocused && (
                  <input 
                    ref={telefonoInputRef}
                    type="tel" 
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className="w-full bg-transparent text-white font-medium outline-none placeholder-gray-700 mt-1"
                    onBlur={(e) => {
                      // Only blur the container if clicking outside
                      if (!e.currentTarget.parentElement.contains(e.relatedTarget)) {
                        // Keep open if telefono has a value, close if empty
                        if (!telefono || telefono.trim() === '') {
                          setIsTelefonoFocused(false);
                        }
                      }
                    }}
                  />
                )}
                <Pencil
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>
          </div>
            </>
          )}

          {activeMenuItem === "CAMBIAR CONTRASEÑA" && (
            <div className="w-full">
              <div className="mb-4 md:mb-6">
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 md:mb-3">Cambiar contraseña</h3>
                <p className="text-gray-600 text-xs md:text-sm">
                  Aquí puedes actualizar tu contraseña para mantener segura tu cuenta
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Old Password Field */}
                <div className="col-span-1">
                  <div className="relative">
                    <input
                      type={showOldPassword ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7bff00]/50 transition-colors pr-20 md:pr-24"
                      placeholder="Enter old password"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-3">
                      <button
                        type="button"
                        onClick={() => setShowOldPassword(!showOldPassword)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* New Password Field */}
                <div className="col-span-1">
                  <div className="relative">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7bff00]/50 transition-colors pr-20 md:pr-24"
                      placeholder="Enter new password"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-3">
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Repeat New Password Field */}
                <div className="col-span-1">
                  <div className="relative">
                    <input
                      type={showRepeatPassword ? "text" : "password"}
                      value={repeatPassword}
                      onChange={(e) => setRepeatPassword(e.target.value)}
                      className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7bff00]/50 transition-colors pr-20 md:pr-24"
                      placeholder="Repeat new password"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-3">
                      <button
                        type="button"
                        onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {showRepeatPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row gap-4">
                <button
                  onClick={generateSecurePassword}
                  disabled={isChangePasswordLoading}
                  className="flex-1 bg-[#1a2e1a] hover:bg-[#1f3a1f] text-white font-bold py-2 px-4 md:px-6 rounded-2xl transition-colors text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  GENERAR UNA CONTRASEÑA SEGURA
                </button>
                <button
                  onClick={handleChangePassword}
                  disabled={
                    isChangePasswordLoading || 
                    !oldPassword?.trim() || 
                    !newPassword?.trim() || 
                    !repeatPassword?.trim() || 
                    newPassword.trim() !== repeatPassword.trim() ||
                    !/^[a-zA-Z0-9_.!?]{5,18}$/.test(newPassword.trim())
                  }
                  className="bg-gradient-to-r text-black from-[#7bff00] to-[#5ae03f] hover:from-[#8aff1a] hover:to-[#37af47] font-bold py-2 px-6 md:px-8 rounded-2xl transition-all shadow-lg text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isChangePasswordLoading ? 'GUARDANDO...' : 'GUARDAR'}
                </button>
                </div>
              </div>              
            </div>
          )}

          {activeMenuItem === "CERRAR SESIÓN" && (
            <div className="w-full">
              <div className="mb-4 md:mb-6">
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 md:mb-3">Cerrar sesión</h3>
                <p className="text-gray-600 text-xs md:text-sm">
                  ¿Estás seguro de que deseas cerrar sesión?
                </p>
              </div>
              <button 
                onClick={() => setShowLogoutDialog(true)}
                className="bg-[#7bff00] hover:bg-[#8aff1a] text-black font-bold py-2 md:py-3 px-6 md:px-8 rounded-2xl transition-colors text-sm md:text-base w-full md:w-auto"
              >
                CERRAR SESIÓN
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      {showLogoutDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#1B1C25] rounded-2xl border border-white/10 shadow-2xl w-full max-w-md mx-4 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-16 pt-4 border-white/10">
              <div className="flex items-center gap-3">
                <img 
                  src="/assets/lemonbet-logo.png" 
                  alt="Lemonbet" 
                  className="h-8 w-auto"
                />
              </div>
              <span className="h-12 w-px bg-gray-500/40"/>
              <h3 className="text-gray-600 text-lg font-bold">Cerrar sesión</h3>
            </div>

            {/* Content */}
            <div className="px-6 py-8 text-center">
              <div className="space-y-2 mb-8">
                <p className="text-white text-xl font-medium">¿Ya te vas?</p>
                <p className="text-white text-xl font-medium">¿Tan rápido?</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 px-14">
                <button
                  onClick={() => setShowLogoutDialog(false)}
                  className="flex-1 bg-gradient-to-r from-[#7bff00] to-[#ffd700] hover:from-[#8aff1a] hover:to-[#ffe033] text-black font-bold py-2 px-4 rounded-xl transition-all"
                >
                  NO
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 bg-[#1d2129] border border-white/20 hover:border-white/40 text-white font-bold py-2.5 md:py-2 px-4 rounded-xl transition-all text-sm md:text-base"
                >
                  SÍ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoutModal;
