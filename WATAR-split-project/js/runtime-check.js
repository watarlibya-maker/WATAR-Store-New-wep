// Ensure React and ReactDOM are globally available
            if (!window.React || !window.ReactDOM) {
               throw new Error('React or ReactDOM not loaded');
            }

            window.React = React;
            window.ReactDOM = ReactDOM;
            window.createPortal = ReactDOM.createPortal;
