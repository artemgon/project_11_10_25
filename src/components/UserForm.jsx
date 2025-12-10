import React, { Component } from 'react';

class UserForm extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            phone: '',
            errors: {
                name: '',
                phone: ''
            },
            touched: {
                name: false,
                phone: false
            }
        };
    }

    validateName = (name) => {
        if (name.length < 2) return 'Ім\'я повинно містити мінімум 2 символи';
        if (name.length > 50) return 'Ім\'я занадто довге (макс. 50 символів)';
        return '';
    };

    validatePhone = (phone) => {
        if (!/^\d+$/.test(phone)) return 'Телефон повинен містити тільки цифри';
        if (phone.length < 10) return 'Телефон повинен містити мінімум 10 цифр';
        if (phone.length > 15) return 'Телефон занадто довгий (макс. 15 цифр)';
        return '';
    };

    handleChange = (e) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            ...prevState,
            [name]: value,
            errors: {
                ...prevState.errors,
                [name]: this.validateField(name, value)
            }
        }));
    };

    validateField = (fieldName, value) => {
        switch(fieldName) {
            case 'name': return this.validateName(value);
            case 'phone': return this.validatePhone(value);
            default: return '';
        }
    };

    handleBlur = (e) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            touched: { ...prevState.touched, [name]: true },
            errors: { ...prevState.errors, [name]: this.validateField(name, value) }
        }));
    };

    handleSubmit = (e) => {
        e.preventDefault();
        
        const errors = {
            name: this.validateName(this.state.name),
            phone: this.validatePhone(this.state.phone)
        };
        
        this.setState({
            errors,
            touched: { name: true, phone: true }
        });
        
        if (!errors.name && !errors.phone) {
            alert('Форма успішно відправлена!');
        }
    };

    handleReset = () => {
        this.setState({
            name: '',
            phone: '',
            errors: { name: '', phone: '' },
            touched: { name: false, phone: false }
        });
    };

    render() {
        const { name, phone, errors, touched } = this.state;
        const isNameValid = !errors.name && touched.name;
        const isPhoneValid = !errors.phone && touched.phone;
        
        return (
            <form 
                onSubmit={this.handleSubmit}
                style={{ 
                    border: '1px solid #ddd', 
                    padding: '25px', 
                    borderRadius: '8px',
                    backgroundColor: '#f9f9f9',
                    maxWidth: '500px',
                    margin: '0 auto'
                }}
            >
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Ім'я:
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={this.handleChange}
                        onBlur={this.handleBlur}
                        style={{
                            width: '100%',
                            padding: '10px',
                            fontSize: '16px',
                            border: `2px solid ${errors.name && touched.name ? '#dc3545' : isNameValid ? '#28a745' : '#ccc'}`,
                            borderRadius: '4px',
                            transition: 'border-color 0.3s'
                        }}
                        placeholder="Введіть ваше ім'я"
                    />
                    {errors.name && touched.name && (
                        <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>
                            {errors.name}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: '25px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Телефон:
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={phone}
                        onChange={this.handleChange}
                        onBlur={this.handleBlur}
                        style={{
                            width: '100%',
                            padding: '10px',
                            fontSize: '16px',
                            border: `2px solid ${errors.phone && touched.phone ? '#dc3545' : isPhoneValid ? '#28a745' : '#ccc'}`,
                            borderRadius: '4px',
                            transition: 'border-color 0.3s'
                        }}
                        placeholder="Введіть номер телефону"
                    />
                    {errors.phone && touched.phone && (
                        <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>
                            {errors.phone}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button
                        type="submit"
                        style={{
                            padding: '12px 25px',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold'
                        }}
                    >
                        Відправити
                    </button>
                    
                    <button
                        type="button"
                        onClick={this.handleReset}
                        style={{
                            padding: '12px 25px',
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        Скинути форму
                    </button>
                </div>
                
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
                    <h4 style={{ marginTop: '0' }}>Вимоги до валідації:</h4>
                    <ul style={{ marginBottom: '0' }}>
                        <li>Ім'я: 2-50 символів</li>
                        <li>Телефон: тільки цифри, 10-15 символів</li>
                    </ul>
                </div>
            </form>
        );
    }
}

export default UserForm;