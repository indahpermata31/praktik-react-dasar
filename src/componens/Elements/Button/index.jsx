const Button = (props) => {
    const { 
      children, 
      className = "bg-black", 
      onClick = () => {}, 
      type="button", 
      disabled
    } = props; // untuk mengisi default
    return (
      <button 
        className={`h-10 px-6 font-semibold rounded-md ${className} text-white`}
        type={type}
        onClick={onClick}
        disabled={disabled} // membuat tombol tidak bisa diklik sementara proses pengiriman form berlangsung
        >
          {children}
      </button>
    );
}

export default Button;